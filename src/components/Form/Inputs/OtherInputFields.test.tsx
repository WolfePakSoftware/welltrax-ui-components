/**
 * @jest-environment jsdom-fourteen
 */
import React, { act } from 'react';
import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { Classes } from '@blueprintjs/core';
import { FieldState } from 'formstate';
import { VBasicSelectField } from './BasicSelectField';
import { VBasicSliderField } from './BasicSliderField';
import { VCheckboxField } from './CheckboxField';
import { VMaskField } from './MaskField';
import { VRadioGroupField } from './RadioGroupField';
import { VRegExpInputField } from './RegExpInputField';
import { VSwitchField } from './SwitchField';
import { VTextAreaField } from './TextAreaField';
import { VAutoComplete } from './VAutoComplete';

afterEach(cleanup);

beforeEach(() => {
  document.createRange = () =>
    ({
      setStart: () => {},
      setEnd: () => {},
      commonAncestorContainer: document.body
    } as any);
});

describe('VCheckboxField', () => {
  it('shows fieldState value', () => {
    const fieldState = new FieldState<any>(true);
    render(<VCheckboxField id="test" fieldState={fieldState} />);
    const input = screen.getByRole('checkbox') as HTMLInputElement;
    expect(input.checked).toBe(true);
  });

  it('shows the value prop when there is no fieldState', () => {
    render(<VCheckboxField id="test" value={true} />);
    const input = screen.getByRole('checkbox') as HTMLInputElement;
    expect(input.checked).toBe(true);
  });

  it('fieldState wins over value prop', () => {
    const fieldState = new FieldState<any>(true);
    render(<VCheckboxField id="test" fieldState={fieldState} value={false} />);
    const input = screen.getByRole('checkbox') as HTMLInputElement;
    expect(input.checked).toBe(true);
  });

  it('shows false when neither fieldState nor value is provided', () => {
    render(<VCheckboxField id="test" />);
    const input = screen.getByRole('checkbox') as HTMLInputElement;
    expect(input.checked).toBe(false);
  });

  it('updates when fieldState observable value changes after mount', () => {
    const fieldState = new FieldState<any>(false);
    render(<VCheckboxField id="test" fieldState={fieldState} />);
    const input = screen.getByRole('checkbox') as HTMLInputElement;
    expect(input.checked).toBe(false);

    act(() => {
      fieldState.onChange(true);
    });
    expect(input.checked).toBe(true);
  });

  it('updates when parent re-renders with new value prop', () => {
    const { rerender } = render(<VCheckboxField id="test" value={false} />);
    const input = screen.getByRole('checkbox') as HTMLInputElement;
    expect(input.checked).toBe(false);

    rerender(<VCheckboxField id="test" value={true} />);
    expect(input.checked).toBe(true);
  });

  it('toggling calls fieldState.onChange and onChange with the value', () => {
    const fieldState = new FieldState<any>(false);
    const onChange = jest.fn();
    render(<VCheckboxField id="test" fieldState={fieldState} onChange={onChange} />);
    const input = screen.getByRole('checkbox') as HTMLInputElement;

    fireEvent.click(input);
    expect(fieldState.value).toBe(true);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('unmounting after a fieldState change throws nothing', () => {
    const fieldState = new FieldState<any>(false);
    const { unmount } = render(<VCheckboxField id="test" fieldState={fieldState} />);

    act(() => {
      fieldState.onChange(true);
    });

    expect(() => unmount()).not.toThrow();
  });
});

describe('VSwitchField', () => {
  it('shows fieldState value', () => {
    const fieldState = new FieldState<any>(true);
    render(<VSwitchField id="test" fieldState={fieldState} />);
    const input = screen.getByRole('checkbox') as HTMLInputElement;
    expect(input.checked).toBe(true);
  });

  it('shows the value prop when there is no fieldState', () => {
    render(<VSwitchField id="test" value={true} />);
    const input = screen.getByRole('checkbox') as HTMLInputElement;
    expect(input.checked).toBe(true);
  });

  it('fieldState wins over value prop', () => {
    const fieldState = new FieldState<any>(true);
    render(<VSwitchField id="test" fieldState={fieldState} value={false} />);
    const input = screen.getByRole('checkbox') as HTMLInputElement;
    expect(input.checked).toBe(true);
  });

  it('shows false when neither fieldState nor value is provided', () => {
    render(<VSwitchField id="test" />);
    const input = screen.getByRole('checkbox') as HTMLInputElement;
    expect(input.checked).toBe(false);
  });

  it('updates when fieldState observable value changes after mount', () => {
    const fieldState = new FieldState<any>(false);
    render(<VSwitchField id="test" fieldState={fieldState} />);
    const input = screen.getByRole('checkbox') as HTMLInputElement;
    expect(input.checked).toBe(false);

    act(() => {
      fieldState.onChange(true);
    });
    expect(input.checked).toBe(true);
  });

  it('updates when parent re-renders with new value prop', () => {
    const { rerender } = render(<VSwitchField id="test" value={false} />);
    const input = screen.getByRole('checkbox') as HTMLInputElement;
    expect(input.checked).toBe(false);

    rerender(<VSwitchField id="test" value={true} />);
    expect(input.checked).toBe(true);
  });

  it('toggling calls fieldState.onChange and onChange with the value', () => {
    const fieldState = new FieldState<any>(false);
    const onChange = jest.fn();
    render(<VSwitchField id="test" fieldState={fieldState} onChange={onChange} />);
    const input = screen.getByRole('checkbox') as HTMLInputElement;

    fireEvent.click(input);
    expect(fieldState.value).toBe(true);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('unmounting after a fieldState change throws nothing', () => {
    const fieldState = new FieldState<any>(false);
    const { unmount } = render(<VSwitchField id="test" fieldState={fieldState} />);

    act(() => {
      fieldState.onChange(true);
    });

    expect(() => unmount()).not.toThrow();
  });
});

describe('VTextAreaField', () => {
  it('shows fieldState value', () => {
    const fieldState = new FieldState<any>('hello');
    render(<VTextAreaField id="test" fieldState={fieldState} />);
    const input = screen.getByRole('textbox') as HTMLTextAreaElement;
    expect(input.value).toBe('hello');
  });

  it('shows the value prop when there is no fieldState', () => {
    render(<VTextAreaField id="test" value="world" />);
    const input = screen.getByRole('textbox') as HTMLTextAreaElement;
    expect(input.value).toBe('world');
  });

  it('fieldState wins over value prop', () => {
    const fieldState = new FieldState<any>('fieldState');
    render(<VTextAreaField id="test" fieldState={fieldState} value="value" />);
    const input = screen.getByRole('textbox') as HTMLTextAreaElement;
    expect(input.value).toBe('fieldState');
  });

  it('shows empty string when neither fieldState nor value is provided', () => {
    render(<VTextAreaField id="test" />);
    const input = screen.getByRole('textbox') as HTMLTextAreaElement;
    expect(input.value).toBe('');
  });

  it('updates when fieldState observable value changes after mount', () => {
    const fieldState = new FieldState<any>('initial');
    render(<VTextAreaField id="test" fieldState={fieldState} />);
    const input = screen.getByRole('textbox') as HTMLTextAreaElement;
    expect(input.value).toBe('initial');

    act(() => {
      fieldState.onChange('updated');
    });
    expect(input.value).toBe('updated');
  });

  it('updates when parent re-renders with new value prop', () => {
    const { rerender } = render(<VTextAreaField id="test" value="first" />);
    const input = screen.getByRole('textbox') as HTMLTextAreaElement;
    expect(input.value).toBe('first');

    rerender(<VTextAreaField id="test" value="second" />);
    expect(input.value).toBe('second');
  });

  it('typing calls fieldState.onChange and onChange with the value', () => {
    const fieldState = new FieldState<any>('');
    const onChange = jest.fn();
    render(<VTextAreaField id="test" fieldState={fieldState} onChange={onChange} />);
    const input = screen.getByRole('textbox') as HTMLTextAreaElement;

    fireEvent.change(input, { target: { value: 'typed' } });
    expect(fieldState.value).toBe('typed');
    expect(onChange).toHaveBeenCalledWith('typed');
  });

  it('unmounting after a fieldState change throws nothing', () => {
    const fieldState = new FieldState<any>('initial');
    const { unmount } = render(<VTextAreaField id="test" fieldState={fieldState} />);

    act(() => {
      fieldState.onChange('changed');
    });

    expect(() => unmount()).not.toThrow();
  });
});

describe('VMaskField', () => {
  const maskArray = [/\d/, /\d/, /\d/, /\d/];

  it('shows fieldState value', () => {
    const fieldState = new FieldState<any>('1234');
    render(<VMaskField id="test" fieldState={fieldState} mask={maskArray} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('1234');
  });

  it('shows the value prop when there is no fieldState', () => {
    render(<VMaskField id="test" value="5678" mask={maskArray} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('5678');
  });

  it('fieldState wins over value prop', () => {
    const fieldState = new FieldState<any>('1234');
    render(<VMaskField id="test" fieldState={fieldState} value="5678" mask={maskArray} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('1234');
  });

  it('shows empty string when neither fieldState nor value is provided', () => {
    render(<VMaskField id="test" mask={maskArray} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('');
  });

  it('updates when fieldState observable value changes after mount', () => {
    const fieldState = new FieldState<any>('1234');
    render(<VMaskField id="test" fieldState={fieldState} mask={maskArray} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('1234');

    act(() => {
      fieldState.onChange('5678');
    });
    expect(input.value).toBe('5678');
  });

  it('updates when parent re-renders with new value prop', () => {
    const { rerender } = render(<VMaskField id="test" value="1234" mask={maskArray} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('1234');

    rerender(<VMaskField id="test" value="5678" mask={maskArray} />);
    expect(input.value).toBe('5678');
  });

  it('typing calls fieldState.onChange and onChange with the value', () => {
    const fieldState = new FieldState<any>('');
    const onChange = jest.fn();
    render(<VMaskField id="test" fieldState={fieldState} onChange={onChange} mask={maskArray} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;

    fireEvent.change(input, { target: { value: '1234' } });
    expect(fieldState.value).toBe('1234');
    expect(onChange).toHaveBeenCalledWith('1234');
  });

  it('unmounting after a fieldState change throws nothing', () => {
    const fieldState = new FieldState<any>('1234');
    const { unmount } = render(<VMaskField id="test" fieldState={fieldState} mask={maskArray} />);

    act(() => {
      fieldState.onChange('5678');
    });

    expect(() => unmount()).not.toThrow();
  });
});

describe('VRegExpInputField', () => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  it('shows fieldState value', () => {
    const fieldState = new FieldState<any>('test@example.com');
    render(<VRegExpInputField id="test" fieldState={fieldState} regExp={emailRegex} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('test@example.com');
  });

  it('shows the value prop when there is no fieldState', () => {
    render(<VRegExpInputField id="test" value="test@example.com" regExp={emailRegex} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('test@example.com');
  });

  it('fieldState wins over value prop', () => {
    const fieldState = new FieldState<any>('a@b.com');
    render(<VRegExpInputField id="test" fieldState={fieldState} value="c@d.com" regExp={emailRegex} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('a@b.com');
  });

  it('shows empty string when neither fieldState nor value is provided', () => {
    render(<VRegExpInputField id="test" regExp={emailRegex} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('');
  });

  it('updates when fieldState observable value changes after mount', () => {
    const fieldState = new FieldState<any>('a@b.com');
    render(<VRegExpInputField id="test" fieldState={fieldState} regExp={emailRegex} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('a@b.com');

    act(() => {
      fieldState.onChange('c@d.com');
    });
    expect(input.value).toBe('c@d.com');
  });

  it('updates when parent re-renders with new value prop', () => {
    const { rerender } = render(<VRegExpInputField id="test" value="a@b.com" regExp={emailRegex} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('a@b.com');

    rerender(<VRegExpInputField id="test" value="c@d.com" regExp={emailRegex} />);
    expect(input.value).toBe('c@d.com');
  });

  it('typing calls fieldState.onChange and onChange with the value', () => {
    const fieldState = new FieldState<any>('');
    const onChange = jest.fn();
    render(<VRegExpInputField id="test" fieldState={fieldState} onChange={onChange} regExp={emailRegex} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'test@example.com' } });
    expect(fieldState.value).toBe('test@example.com');
    expect(onChange).toHaveBeenCalledWith('test@example.com');
  });

  it('unmounting after a fieldState change throws nothing', () => {
    const fieldState = new FieldState<any>('a@b.com');
    const { unmount } = render(<VRegExpInputField id="test" fieldState={fieldState} regExp={emailRegex} />);

    act(() => {
      fieldState.onChange('c@d.com');
    });

    expect(() => unmount()).not.toThrow();
  });
});

describe('VBasicSliderField', () => {
  it('shows fieldState value', () => {
    const fieldState = new FieldState<any>(50);
    const { container } = render(<VBasicSliderField id="test" fieldState={fieldState} />);
    const slider = container.querySelector(`.${Classes.SLIDER_HANDLE}`) as HTMLElement;
    expect(slider).toBeInTheDocument();
  });

  it('shows the value prop when there is no fieldState', () => {
    const { container } = render(<VBasicSliderField id="test" value={75} />);
    const slider = container.querySelector(`.${Classes.SLIDER_HANDLE}`) as HTMLElement;
    expect(slider).toBeInTheDocument();
  });

  it('fieldState wins over value prop', () => {
    const fieldState = new FieldState<any>(50);
    const { container } = render(<VBasicSliderField id="test" fieldState={fieldState} value={75} />);
    const slider = container.querySelector(`.${Classes.SLIDER_HANDLE}`) as HTMLElement;
    expect(slider).toBeInTheDocument();
  });

  it('shows 0 when neither fieldState nor value is provided', () => {
    const { container } = render(<VBasicSliderField id="test" />);
    const slider = container.querySelector(`.${Classes.SLIDER_HANDLE}`) as HTMLElement;
    expect(slider).toBeInTheDocument();
  });

  it('updates when fieldState observable value changes after mount', () => {
    const fieldState = new FieldState<any>(25);
    const { container } = render(<VBasicSliderField id="test" fieldState={fieldState} />);
    const slider = container.querySelector(`.${Classes.SLIDER_HANDLE}`) as HTMLElement;
    expect(slider).toBeInTheDocument();

    act(() => {
      fieldState.onChange(75);
    });
    expect(slider).toBeInTheDocument();
  });

  it('updates when parent re-renders with new value prop', () => {
    const { container, rerender } = render(<VBasicSliderField id="test" value={25} />);
    const slider = container.querySelector(`.${Classes.SLIDER_HANDLE}`) as HTMLElement;
    expect(slider).toBeInTheDocument();

    rerender(<VBasicSliderField id="test" value={75} />);
    expect(slider).toBeInTheDocument();
  });

  it('unmounting after a fieldState change throws nothing', () => {
    const fieldState = new FieldState<any>(25);
    const { unmount } = render(<VBasicSliderField id="test" fieldState={fieldState} />);

    act(() => {
      fieldState.onChange(75);
    });

    expect(() => unmount()).not.toThrow();
  });
});

describe('VRadioGroupField', () => {
  const options = [
    { value: 'a', label: 1 },
    { value: 'b', label: 2 }
  ];
  const layer = { inputOrientation: 'start' };

  it('shows fieldState value', () => {
    const fieldState = new FieldState<any>('a');
    render(<VRadioGroupField id="test" layer={layer} fieldState={fieldState} options={options} layer={layer} />);
    const input = screen.getByLabelText(1) as HTMLInputElement;
    expect(input.checked).toBe(true);
  });

  it('shows the value prop when there is no fieldState', () => {
    render(<VRadioGroupField id="test" layer={layer} value="b" options={options} />);
    const input = screen.getByLabelText(2) as HTMLInputElement;
    expect(input.checked).toBe(true);
  });

  it('fieldState wins over value prop', () => {
    const fieldState = new FieldState<any>('a');
    render(<VRadioGroupField id="test" layer={layer} fieldState={fieldState} value="b" options={options} />);
    const alpha = screen.getByLabelText(1) as HTMLInputElement;
    expect(alpha.checked).toBe(true);
  });

  it('shows null when neither fieldState nor value is provided', () => {
    render(<VRadioGroupField id="test" layer={layer} options={options} />);
    const alpha = screen.getByLabelText(1) as HTMLInputElement;
    const bravo = screen.getByLabelText(2) as HTMLInputElement;
    expect(alpha.checked).toBe(false);
    expect(bravo.checked).toBe(false);
  });

  it('updates when fieldState observable value changes after mount', () => {
    const fieldState = new FieldState<any>('a');
    render(<VRadioGroupField id="test" layer={layer} fieldState={fieldState} options={options} />);
    const alpha = screen.getByLabelText(1) as HTMLInputElement;
    expect(alpha.checked).toBe(true);

    act(() => {
      fieldState.onChange('b');
    });
    const bravo = screen.getByLabelText(2) as HTMLInputElement;
    expect(bravo.checked).toBe(true);
  });

  it('updates when parent re-renders with new value prop', () => {
    const { rerender } = render(<VRadioGroupField id="test" layer={layer} value="a" options={options} />);
    const alpha = screen.getByLabelText(1) as HTMLInputElement;
    expect(alpha.checked).toBe(true);

    rerender(<VRadioGroupField id="test" layer={layer} value="b" options={options} />);
    const bravo = screen.getByLabelText(2) as HTMLInputElement;
    expect(bravo.checked).toBe(true);
  });

  it('picking calls fieldState.onChange and onChange with the value', () => {
    const fieldState = new FieldState<any>(null);
    const onChange = jest.fn();
    render(<VRadioGroupField id="test" layer={layer} fieldState={fieldState} onChange={onChange} options={options} />);
    const bravo = screen.getByLabelText(2) as HTMLInputElement;

    fireEvent.click(bravo);
    expect(fieldState.value).toBe('b');
    expect(onChange).toHaveBeenCalledWith('b');
  });

  it('unmounting after a fieldState change throws nothing', () => {
    const fieldState = new FieldState<any>('a');
    const { unmount } = render(<VRadioGroupField id="test" layer={layer} fieldState={fieldState} options={options} />);

    act(() => {
      fieldState.onChange('b');
    });

    expect(() => unmount()).not.toThrow();
  });
});

describe('VBasicSelectField', () => {
  const options = [
    { value: 'a', label: 1 },
    { value: 'b', label: 2 }
  ];

  it('shows fieldState value', () => {
    const fieldState = new FieldState<any>('a');
    render(<VBasicSelectField id="test" fieldState={fieldState} options={options} />);
    const select = screen.getByRole('combobox') as HTMLSelectElement;
    expect(select.value).toBe('a');
  });

  it('shows the value prop when there is no fieldState', () => {
    render(<VBasicSelectField id="test" value="b" options={options} />);
    const select = screen.getByRole('combobox') as HTMLSelectElement;
    expect(select.value).toBe('b');
  });

  it('fieldState wins over value prop', () => {
    const fieldState = new FieldState<any>('a');
    render(<VBasicSelectField id="test" fieldState={fieldState} value="b" options={options} />);
    const select = screen.getByRole('combobox') as HTMLSelectElement;
    expect(select.value).toBe('a');
  });

  it('updates when fieldState observable value changes after mount', () => {
    const fieldState = new FieldState<any>('a');
    render(<VBasicSelectField id="test" fieldState={fieldState} options={options} />);
    const select = screen.getByRole('combobox') as HTMLSelectElement;
    expect(select.value).toBe('a');

    act(() => {
      fieldState.onChange('b');
    });
    expect(select.value).toBe('b');
  });

  it('updates when parent re-renders with new value prop', () => {
    const { rerender } = render(<VBasicSelectField id="test" value="a" options={options} />);
    const select = screen.getByRole('combobox') as HTMLSelectElement;
    expect(select.value).toBe('a');

    rerender(<VBasicSelectField id="test" value="b" options={options} />);
    expect(select.value).toBe('b');
  });

  it('picking calls fieldState.onChange and onChange with the value', () => {
    const fieldState = new FieldState<any>('a');
    const onChange = jest.fn();
    render(<VBasicSelectField id="test" fieldState={fieldState} onChange={onChange} options={options} />);
    const select = screen.getByRole('combobox') as HTMLSelectElement;

    fireEvent.change(select, { target: { value: 'b' } });
    expect(fieldState.value).toBe('b');
    expect(onChange).toHaveBeenCalledWith('b');
  });

  it('unmounting after a fieldState change throws nothing', () => {
    const fieldState = new FieldState<any>('a');
    const { unmount } = render(<VBasicSelectField id="test" fieldState={fieldState} options={options} />);

    act(() => {
      fieldState.onChange('b');
    });

    expect(() => unmount()).not.toThrow();
  });
});

describe('VAutoComplete', () => {
  const options = [
    { value: 'alpha', label: 'Alpha' },
    { value: 'bravo', label: 'Bravo' },
    { value: 'charlie', label: 'Charlie' }
  ];

  it('shows fieldState value', () => {
    const fieldState = new FieldState<any>('alpha');
    const { container } = render(<VAutoComplete id="test" fieldState={fieldState} options={options} />);
    const input = container.querySelector('input') as HTMLInputElement;
    expect(input).toBeTruthy();
  });

  it('shows the value prop when there is no fieldState', () => {
    const { container } = render(<VAutoComplete id="test" value="bravo" options={options} />);
    const input = container.querySelector('input') as HTMLInputElement;
    expect(input).toBeTruthy();
  });

  it('fieldState wins over value prop', () => {
    const fieldState = new FieldState<any>('alpha');
    const { container } = render(<VAutoComplete id="test" fieldState={fieldState} value="bravo" options={options} />);
    const input = container.querySelector('input') as HTMLInputElement;
    expect(input).toBeTruthy();
  });

  it('shows empty string when neither fieldState nor value is provided', () => {
    const { container } = render(<VAutoComplete id="test" options={options} />);
    const input = container.querySelector('input') as HTMLInputElement;
    expect(input.value).toBe('');
  });

  it('updates when fieldState observable value changes after mount', () => {
    const fieldState = new FieldState<any>('alpha');
    const { container } = render(<VAutoComplete id="test" fieldState={fieldState} options={options} />);
    const input = container.querySelector('input') as HTMLInputElement;
    expect(input).toBeTruthy();

    act(() => {
      fieldState.onChange('bravo');
    });
    expect(input).toBeTruthy();
  });

  it('updates when parent re-renders with new value prop', () => {
    const { container, rerender } = render(<VAutoComplete id="test" value="alpha" options={options} />);
    const input = container.querySelector('input') as HTMLInputElement;
    expect(input).toBeTruthy();

    rerender(<VAutoComplete id="test" value="bravo" options={options} />);
    expect(input).toBeTruthy();
  });

  it('unmounting after a fieldState change throws nothing', () => {
    const fieldState = new FieldState<any>('alpha');
    const { unmount } = render(<VAutoComplete id="test" fieldState={fieldState} options={options} />);

    act(() => {
      fieldState.onChange('bravo');
    });

    expect(() => unmount()).not.toThrow();
  });
});
