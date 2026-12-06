/**
 * @jest-environment jsdom-fourteen
 */
import React, { act } from 'react';
import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { FieldState } from 'formstate';
import { VInputField } from './InputField';
import { VInputFieldWithSuggestions } from './VInputWIthSuggestions';

afterEach(cleanup);

describe('VInputField', () => {
  it('shows fieldState value', () => {
    const fieldState = new FieldState<any>('hello');
    render(<VInputField id="test" fieldState={fieldState} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('hello');
  });

  it('shows the value prop when there is no fieldState', () => {
    render(<VInputField id="test" value="world" />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('world');
  });

  it('fieldState wins over value prop', () => {
    const fieldState = new FieldState<any>('fieldState');
    render(<VInputField id="test" fieldState={fieldState} value="value" />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('fieldState');
  });

  it('shows empty string when neither fieldState nor value is provided', () => {
    render(<VInputField id="test" />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('');
  });

  it('shows uppercased value when upperCaseFormat is true', () => {
    const fieldState = new FieldState<any>('hello');
    render(<VInputField id="test" fieldState={fieldState} upperCaseFormat />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('hello');
    expect(input.style.textTransform).toBe('uppercase');
  });

  it('updates when fieldState observable value changes after mount', () => {
    const fieldState = new FieldState<any>('initial');
    render(<VInputField id="test" fieldState={fieldState} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('initial');

    act(() => {
      fieldState.onChange('updated');
    });
    expect(input.value).toBe('updated');
  });

  it('updates when parent re-renders with new value prop', () => {
    const { rerender } = render(<VInputField id="test" value="first" />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('first');

    rerender(<VInputField id="test" value="second" />);
    expect(input.value).toBe('second');
  });

  it('clears when parent re-renders with empty value', () => {
    const { rerender } = render(<VInputField id="test" value="something" />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('something');

    rerender(<VInputField id="test" value="" />);
    expect(input.value).toBe('');
  });

  it('typing calls fieldState.onChange with the value', () => {
    const fieldState = new FieldState<any>('');
    render(<VInputField id="test" fieldState={fieldState} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'typed' } });
    expect(fieldState.value).toBe('typed');
    expect(input.value).toBe('typed');
  });

  it('typing calls onChange prop with the value', () => {
    const onChange = jest.fn();
    render(<VInputField id="test" onChange={onChange} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'typed' } });
    expect(onChange).toHaveBeenCalledWith('typed');
  });

  it('typing with upperCaseFormat calls onChange with uppercased value', () => {
    const fieldState = new FieldState<any>('');
    const onChange = jest.fn();
    render(
      <VInputField
        id="test"
        fieldState={fieldState}
        onChange={onChange}
        upperCaseFormat
      />
    );
    const input = screen.getByRole('textbox') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });
    expect(fieldState.value).toBe('ABC');
    expect(onChange).toHaveBeenCalledWith('ABC');
  });

  it('unmounting after a fieldState change throws nothing', () => {
    const fieldState = new FieldState<any>('initial');
    const { unmount } = render(<VInputField id="test" fieldState={fieldState} />);

    act(() => {
      fieldState.onChange('changed');
    });

    expect(() => unmount()).not.toThrow();
  });
});

describe('VInputFieldWithSuggestions', () => {
  beforeEach(() => {
    document.createRange = () =>
      ({
        setStart: () => {},
        setEnd: () => {},
        commonAncestorContainer: document.body
      } as any);
  });

  it('shows fieldState value', () => {
    const fieldState = new FieldState<any>('hello');
    render(<VInputFieldWithSuggestions id="test" fieldState={fieldState} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('hello');
  });

  it('shows the value prop when there is no fieldState', () => {
    render(<VInputFieldWithSuggestions id="test" value="world" />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('world');
  });

  it('fieldState wins over value prop', () => {
    const fieldState = new FieldState<any>('fieldState');
    render(
      <VInputFieldWithSuggestions
        id="test"
        fieldState={fieldState}
        value="value"
      />
    );
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('fieldState');
  });

  it('shows empty string when neither fieldState nor value is provided', () => {
    render(<VInputFieldWithSuggestions id="test" />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('');
  });

  it('shows uppercased value when upperCaseFormat is true', () => {
    const fieldState = new FieldState<any>('hello');
    render(
      <VInputFieldWithSuggestions
        id="test"
        fieldState={fieldState}
        upperCaseFormat
      />
    );
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('hello');
    expect(input.style.textTransform).toBe('uppercase');
  });

  it('updates when fieldState observable value changes after mount', () => {
    const fieldState = new FieldState<any>('initial');
    render(<VInputFieldWithSuggestions id="test" fieldState={fieldState} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('initial');

    act(() => {
      fieldState.onChange('updated');
    });
    expect(input.value).toBe('updated');
  });

  it('updates when parent re-renders with new value prop', () => {
    const { rerender } = render(
      <VInputFieldWithSuggestions id="test" value="first" />
    );
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('first');

    rerender(<VInputFieldWithSuggestions id="test" value="second" />);
    expect(input.value).toBe('second');
  });

  it('clears when parent re-renders with empty value', () => {
    const { rerender } = render(
      <VInputFieldWithSuggestions id="test" value="something" />
    );
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('something');

    rerender(<VInputFieldWithSuggestions id="test" value="" />);
    expect(input.value).toBe('');
  });

  it('typing calls fieldState.onChange with the value', () => {
    const fieldState = new FieldState<any>('');
    render(<VInputFieldWithSuggestions id="test" fieldState={fieldState} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'typed' } });
    expect(fieldState.value).toBe('typed');
    expect(input.value).toBe('typed');
  });

  it('typing calls onChange prop with the value', () => {
    const onChange = jest.fn();
    render(<VInputFieldWithSuggestions id="test" onChange={onChange} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'typed' } });
    expect(onChange).toHaveBeenCalledWith('typed');
  });

  it('typing with upperCaseFormat calls onChange with uppercased value', () => {
    const fieldState = new FieldState<any>('');
    const onChange = jest.fn();
    render(
      <VInputFieldWithSuggestions
        id="test"
        fieldState={fieldState}
        onChange={onChange}
        upperCaseFormat
      />
    );
    const input = screen.getByRole('textbox') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });
    expect(fieldState.value).toBe('ABC');
    expect(onChange).toHaveBeenCalledWith('ABC');
  });

  it('picking a suggestion calls fieldState.onChange and onChange with the value', () => {
    const fieldState = new FieldState<any>('');
    const onChange = jest.fn();
    const options = [
      { value: 'a', label: 'Alpha' },
      { value: 'b', label: 'Bravo' }
    ];
    let componentInstance: any;
    class TestWrapper extends React.Component {
      render() {
        return (
          <VInputFieldWithSuggestions
            ref={(ref: any) => {
              componentInstance = ref;
            }}
            id="test"
            fieldState={fieldState}
            onChange={onChange}
            options={options}
          />
        );
      }
    }
    render(<TestWrapper />);

    act(() => {
      componentInstance.onClickedOption('Alpha');
    });

    expect(fieldState.value).toBe('Alpha');
    expect(onChange).toHaveBeenCalledWith('Alpha');
  });

  it('picking a suggestion with upperCaseFormat sends uppercased value', () => {
    const fieldState = new FieldState<any>('');
    const onChange = jest.fn();
    const options = [
      { value: 'b', label: 'Bravo' }
    ];
    let componentInstance: any;
    class TestWrapper extends React.Component {
      render() {
        return (
          <VInputFieldWithSuggestions
            ref={(ref: any) => {
              componentInstance = ref;
            }}
            id="test"
            fieldState={fieldState}
            onChange={onChange}
            options={options}
            upperCaseFormat
          />
        );
      }
    }
    render(<TestWrapper />);

    act(() => {
      componentInstance.onClickedOption('Bravo');
    });

    expect(fieldState.value).toBe('BRAVO');
    expect(onChange).toHaveBeenCalledWith('BRAVO');
  });

  it('unmounting after a fieldState change throws nothing', () => {
    const fieldState = new FieldState<any>('initial');
    const { unmount } = render(
      <VInputFieldWithSuggestions id="test" fieldState={fieldState} />
    );

    act(() => {
      fieldState.onChange('changed');
    });

    expect(() => unmount()).not.toThrow();
  });
});
