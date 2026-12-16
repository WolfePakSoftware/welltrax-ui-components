/**
 * @jest-environment jsdom-fourteen
 */
import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { Classes } from '@blueprintjs/core';
import { VSelectField } from './SelectField';
import { VSelectMultiple } from './SelectMultipleField';
import { VAutoComplete } from './VAutoComplete';
import { FieldState } from 'formstate';

const originalCreateRange = document.createRange;

beforeAll(() => {
  document.createRange = () =>
    ({
      setStart: () => {},
      setEnd: () => {},
      commonAncestorContainer: document.body
    } as any);
});

afterAll(() => {
  document.createRange = originalCreateRange;
});

// Blueprint 3 behavior baselines for select components before the Blueprint 6 migration.

const options = [
  { value: 1, label: 'Alpha' },
  { value: 2, label: 'Bravo' },
  { value: 3, label: 'Charlie' }
];

describe('VSelectField open and close', () => {
  it('opens the popover on button click and shows menu items', () => {
    render(<VSelectField options={options} filterable={false} />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(screen.getByText('Bravo')).toBeInTheDocument();
    expect(screen.getByText('Charlie')).toBeInTheDocument();
  });

  it('closes the popover when an item is selected', async () => {
    const fieldState = new FieldState<any>(1);
    render(<VSelectField options={options} fieldState={fieldState} filterable={false} />);

    const button = screen.getByRole('button', { name: 'Alpha' });
    fireEvent.click(button);

    const item = screen.getByText('Bravo');
    fireEvent.click(item);

    expect(await screen.findByRole('button', { name: 'Bravo' })).toBeInTheDocument();
  });
});

describe('VSelectField filtering', () => {
  it('filters options based on user input', () => {
    render(<VSelectField options={options} filterable={true} />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    const input = document.querySelector(`.${Classes.INPUT}`) as HTMLInputElement;
    act(() => {
      fireEvent.change(input, { target: { value: 'bra' } });
    });

    expect(screen.getByText('Bravo')).toBeInTheDocument();
    expect(screen.queryByText('Alpha')).not.toBeInTheDocument();
    expect(screen.queryByText('Charlie')).not.toBeInTheDocument();
  });

  it('shows all options when filter is cleared', () => {
    render(<VSelectField options={options} filterable={true} />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    const input = document.querySelector(`.${Classes.INPUT}`) as HTMLInputElement;
    act(() => {
      fireEvent.change(input, { target: { value: 'bra' } });
    });
    act(() => {
      fireEvent.change(input, { target: { value: '' } });
    });

    expect(screen.getByText('Alpha')).toBeInTheDocument();
    expect(screen.getByText('Bravo')).toBeInTheDocument();
    expect(screen.getByText('Charlie')).toBeInTheDocument();
  });
});

describe('VSelectField keyboard navigation', () => {
  it('moves through options with arrow keys', () => {
    render(<VSelectField options={options} filterable={true} />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    const input = document.querySelector(`.${Classes.INPUT}`) as HTMLInputElement;
    act(() => {
      fireEvent.keyDown(input, { key: 'ArrowDown', keyCode: 40 });
    });

    const activeItem = document.querySelector(`.${Classes.MENU_ITEM}.${Classes.ACTIVE}`);
    expect(activeItem?.textContent).toBe('Alpha');

    act(() => {
      fireEvent.keyDown(input, { key: 'ArrowDown', keyCode: 40 });
    });

    const nextActive = document.querySelector(`.${Classes.MENU_ITEM}.${Classes.ACTIVE}`);
    expect(nextActive?.textContent).toBe('Bravo');
  });
});

describe('VSelectField onChange callback', () => {
  it('passes the selected value to fieldState onChange', async () => {
    const fieldState = new FieldState<any>(1);

    render(<VSelectField options={options} fieldState={fieldState} filterable={false} />);

    const button = screen.getByRole('button', { name: 'Alpha' });
    fireEvent.click(button);

    const item = screen.getByText('Charlie');
    fireEvent.click(item);

    await screen.findByRole('button', { name: 'Charlie' });
    expect(fieldState.value).toBe(3);
  });
});

describe('VSelectField popover placement props', () => {
  it('accepts popoverProps', () => {
    render(
      <VSelectField
        options={options}
        popoverProps={{
          minimal: false
        }}
        filterable={false}
      />
    );

    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(screen.getByText('Alpha')).toBeInTheDocument();
  });
});

describe('VSelectMultiple open and close', () => {
  it('opens the popover on button click', () => {
    render(<VSelectMultiple options={options} filterable={false} />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(screen.getByText('Alpha')).toBeInTheDocument();
  });

  it('stays open when an item is selected to allow multiple selections', () => {
    render(<VSelectMultiple options={options} filterable={false} />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    const item = screen.getByText('Bravo');
    fireEvent.click(item);

    expect(screen.getByText('Alpha')).toBeInTheDocument();
    expect(screen.getByText('Charlie')).toBeInTheDocument();
  });
});

describe('VSelectMultiple filtering', () => {
  it('filters options based on user input', () => {
    render(<VSelectMultiple options={options} filterable={true} />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    const input = document.querySelector(`.${Classes.INPUT}`) as HTMLInputElement;
    act(() => {
      fireEvent.change(input, { target: { value: 'cha' } });
    });

    expect(screen.getByText('Charlie')).toBeInTheDocument();
    expect(screen.queryByText('Alpha')).not.toBeInTheDocument();
  });
});

describe('VSelectField Escape key closes popover', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('closes the popover when Escape is pressed', () => {
    render(<VSelectField options={options} filterable={true} />);

    const button = screen.getByRole('button');
    act(() => {
      fireEvent.click(button);
    });

    act(() => {
      jest.advanceTimersByTime(400);
    });

    expect(screen.getByText('Alpha')).toBeInTheDocument();

    const input = document.querySelector(`.${Classes.INPUT}`) as HTMLInputElement;
    act(() => {
      fireEvent.keyDown(input, { key: 'Escape', keyCode: 27 });
    });

    act(() => {
      jest.advanceTimersByTime(400);
    });

    expect(screen.queryByText('Alpha')).not.toBeInTheDocument();
  });
});

describe('VSelectField outside click closes popover', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('closes the popover when clicking outside', () => {
    render(<VSelectField options={options} filterable={false} />);

    const button = screen.getByRole('button');
    act(() => {
      fireEvent.click(button);
    });

    act(() => {
      jest.advanceTimersByTime(400);
    });

    expect(screen.getByText('Alpha')).toBeInTheDocument();

    act(() => {
      fireEvent.mouseDown(document.body);
    });

    act(() => {
      jest.advanceTimersByTime(400);
    });

    expect(screen.queryByText('Alpha')).not.toBeInTheDocument();
  });
});


describe('VSelectMultiple Escape key closes popover', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('closes the popover when Escape is pressed', () => {
    render(<VSelectMultiple options={options} filterable={true} />);

    const button = screen.getByRole('button');
    act(() => {
      fireEvent.click(button);
    });

    act(() => {
      jest.advanceTimersByTime(400);
    });

    expect(screen.getByText('Alpha')).toBeInTheDocument();

    const input = document.querySelector(`.${Classes.INPUT}`) as HTMLInputElement;
    act(() => {
      fireEvent.keyDown(input, { key: 'Escape', keyCode: 27 });
    });

    act(() => {
      jest.advanceTimersByTime(400);
    });

    expect(screen.queryByText('Alpha')).not.toBeInTheDocument();
  });
});

describe('VSelectMultiple outside click closes popover', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('closes the popover when clicking outside', () => {
    render(<VSelectMultiple options={options} filterable={false} />);

    const button = screen.getByRole('button');
    act(() => {
      fireEvent.click(button);
    });

    act(() => {
      jest.advanceTimersByTime(400);
    });

    expect(screen.getByText('Alpha')).toBeInTheDocument();

    act(() => {
      fireEvent.mouseDown(document.body);
    });

    act(() => {
      jest.advanceTimersByTime(400);
    });

    expect(screen.queryByText('Alpha')).not.toBeInTheDocument();
  });
});


describe('VAutoComplete typing filters and selection', () => {
  const autoCompleteOptions = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
    { value: 'cherry', label: 'Cherry' },
    { value: 'date', label: 'Date' }
  ];

  it('filters suggestions as user types', () => {
    const fieldState = new FieldState('');

    render(<VAutoComplete options={autoCompleteOptions} fieldState={fieldState} />);

    const input = screen.getByRole('combobox') as HTMLInputElement;
    act(() => {
      fireEvent.focus(input);
      fireEvent.change(input, { target: { value: 'ban' } });
    });

    expect(screen.getByText('Banana')).toBeInTheDocument();
    expect(screen.queryByText('Apple')).not.toBeInTheDocument();
    expect(screen.queryByText('Cherry')).not.toBeInTheDocument();
  });

  it('calls onChange when clicking a suggestion', () => {
    const fieldState = new FieldState('');

    render(<VAutoComplete options={autoCompleteOptions} fieldState={fieldState} />);

    const input = screen.getByRole('combobox') as HTMLInputElement;
    act(() => {
      fireEvent.focus(input);
      fireEvent.change(input, { target: { value: 'ban' } });
    });

    const item = screen.getByText('Banana');
    act(() => {
      fireEvent.click(item);
    });

    expect(fieldState.value).toBe('banana');
  });

});

