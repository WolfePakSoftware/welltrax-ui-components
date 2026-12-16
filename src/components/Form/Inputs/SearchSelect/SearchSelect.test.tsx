/**
 * @jest-environment jsdom-fourteen
 */
import React, { act } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { Classes, Icon } from '@blueprintjs/core';
import { SearchSelect } from './SearchSelect';
import { FlexDiv } from './styled';
import { SelectSelectionInfo } from './SelectSelectionInfo';
import { UIRoles } from '../../../theme/roles';

const options = [
  { value: 1, label: 'Alpha' },
  { value: 2, label: 'Bravo' },
  { value: 3, label: 'Charlie' }
];

const originalCreateRange = document.createRange;

beforeAll(() => {
  // Popper.js positions the popover with document.createRange, which jsdom lacks.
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

const typeIntoClosedMultiSelect = (selected: number[], text: string) => {
  render(
    <SearchSelect
      multi
      value={selected}
      options={options}
      onChange={() => {}}
    />
  );
  const input = screen.getByRole('textbox') as HTMLInputElement;
  act(() => {
    fireEvent.change(input, { target: { value: text } });
  });
  return input;
};

describe('SearchSelect multi: typing into a closed select', () => {
  it.each([
    ['no selection', []],
    ['one selection', [1]],
    ['two selections', [1, 2]]
  ])('keeps the typed text with %s', (_name, selected) => {
    const input = typeIntoClosedMultiSelect(selected as number[], 'b');

    expect(input.value).toBe('b');
  });

  it('keeps every character as typing continues', () => {
    const input = typeIntoClosedMultiSelect([], 'b');

    act(() => {
      fireEvent.change(input, { target: { value: 'br' } });
    });

    expect(input.value).toBe('br');
  });

  it('opens the popover while keeping the typed text', () => {
    const input = typeIntoClosedMultiSelect([], 'b');

    expect(input.value).toBe('b');
    expect(screen.getByText('Bravo')).toBeInTheDocument();
  });

  it.each([
    ['no selection', [], ''],
    ['one selection', [1], 'Alpha']
  ])(
    'still resets the text when the popover closes with %s',
    (_name, selected, expectedText) => {
      const input = typeIntoClosedMultiSelect(selected as number[], 'b');
      expect(screen.getByText('Bravo')).toBeInTheDocument();

      act(() => {
        fireEvent.mouseDown(document.body);
      });

      expect(input.value).toBe(expectedText);
    }
  );
});

describe('SearchSelect gradient', () => {
  it('uses --ui-gradient-near-white-1 (#fbfbfb) and --ui-gradient-near-white-2 (#fefefe) for gradient stops', () => {
    const { container } = render(
      <>
        <UIRoles />
        <FlexDiv disabled={false} data-testid="flex-div" />
      </>
    );
    const flexDiv = container.querySelector('[data-testid="flex-div"]') as HTMLElement;
    expect(flexDiv).toBeInTheDocument();

    const allStyles = Array.from(container.ownerDocument.querySelectorAll('style'))
      .map(s => s.textContent || '')
      .join('');

    expect(allStyles).toContain('--ui-gradient-near-white-1:#fbfbfb');
    expect(allStyles).toContain('--ui-gradient-near-white-2:#fefefe');
    expect(allStyles).toMatch(/linear-gradient[\s\S]*var\(--ui-gradient-near-white-1\)/);
    expect(allStyles).toMatch(/linear-gradient[\s\S]*var\(--ui-gradient-near-white-2\)/);
  });
});

describe('SearchSelect keyboard', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  // Browsers send both key and keyCode; each key is cleared 10 ms after it lands.
  const press = (target: Element, init: object) => {
    act(() => {
      fireEvent.keyUp(target, init);
    });
    act(() => {
      jest.advanceTimersByTime(10);
    });
  };
  const arrowDown = { key: 'ArrowDown', keyCode: 40 };
  const arrowUp = { key: 'ArrowUp', keyCode: 38 };
  const enter = { key: 'Enter', keyCode: 13 };
  const del = { key: 'Delete', keyCode: 46 };

  const openByTyping = () => {
    render(<SearchSelect value={''} options={options} onChange={() => {}} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    act(() => {
      fireEvent.change(input, { target: { value: 'a' } });
    });
    return input;
  };

  const activeLabel = () =>
    document.querySelector(`.select-item.${Classes.ACTIVE}`)?.textContent;

  it('moves through the options with the arrow keys and picks one with Enter', () => {
    const input = openByTyping();

    press(input, arrowDown);
    expect(activeLabel()).toBe('Alpha');
    press(input, arrowDown);
    expect(activeLabel()).toBe('Bravo');
    press(input, arrowUp);
    press(input, arrowUp);
    expect(activeLabel()).toBe('Charlie');

    press(input, enter);
    expect(input.value).toBe('Charlie');
  });

  it('ignores an Enter that commits an input method composition', () => {
    const input = openByTyping();
    press(input, arrowDown);

    press(input, { key: 'Enter', keyCode: 229, isComposing: true });
    press(input, { key: 'Enter', keyCode: 229 });

    expect(input.value).toBe('a');
    expect(activeLabel()).toBe('Alpha');
  });

  it('acts on a key whose real key code arrives while composing, as before', () => {
    const input = openByTyping();
    press(input, arrowDown);

    press(input, { ...enter, isComposing: true });

    expect(input.value).toBe('Alpha');
  });

  it('ignores keys it does not handle', () => {
    const input = openByTyping();

    press(input, { key: 'b', keyCode: 66 });
    press(input, { key: 'Escape', keyCode: 27 });

    expect(activeLabel()).toBeUndefined();
    expect(input.value).toBe('a');
  });

  it('clears the selection with Delete while open', () => {
    const onChange = jest.fn();
    render(
      <SearchSelect
        value={2}
        options={options}
        onChange={onChange}
        allowEmpty
      />
    );
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('Bravo');
    act(() => {
      fireEvent.click(input);
    });

    press(input, del);

    expect(onChange).toHaveBeenLastCalledWith('');
    expect(input.value).toBe('');
  });
});

describe('SelectSelectionInfo right icon', () => {
  const info = (rightIcon?: any) =>
    render(
      <SelectSelectionInfo
        count={0}
        deselectAllItems={() => {}}
        multi={false}
        disabled
        rightIcon={rightIcon}
      />
    ).container;

  it('renders an element icon as given, without the caret tag classes', () => {
    const icon = info(<Icon icon="search" />).querySelector(`.${Classes.ICON}`);
    expect(icon).toHaveClass(`${Classes.ICON}-search`);
    expect(icon).not.toHaveClass(Classes.TAG);
    expect(icon).not.toHaveClass('gsi-selection-caret');
  });

  it('styles a named icon as the caret', () => {
    const icon = info('search').querySelector(`.${Classes.ICON}`);
    expect(icon).toHaveClass(
      Classes.TAG,
      Classes.MINIMAL,
      'gsi-selection-caret'
    );
  });
});
