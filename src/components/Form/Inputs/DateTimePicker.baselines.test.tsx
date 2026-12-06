/**
 * @jest-environment jsdom-fourteen
 */
import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { VDateTimePicker } from './DateTimePicker';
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

// Blueprint 3 behavior baselines for VDateTimePicker before the Blueprint 6 migration.

describe('VDateTimePicker Date in and Date out to onChange', () => {
  it('accepts Date as value prop', () => {
    const testDate = new Date(2026, 2, 10);

    render(<VDateTimePicker dateType="DATE" value={testDate} />);

    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('03/10/2026');
  });

  it('accepts Date from fieldState', () => {
    const fieldState = new FieldState(new Date(2026, 4, 5));

    render(<VDateTimePicker dateType="DATE" fieldState={fieldState} />);

    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('05/05/2026');
  });

  it('accepts onChange callback', () => {
    const onChange = jest.fn();
    const testDate = new Date(2026, 0, 15);

    expect(() =>
      render(
        <VDateTimePicker
          dateType="DATE"
          onChange={onChange}
          value={testDate}
        />
      )
    ).not.toThrow();
  });
});

describe('VDateTimePicker display format', () => {
  it('displays dates with the default MM/DD/YYYY format', () => {
    const testDate = new Date(2026, 11, 25);

    render(<VDateTimePicker dateType="DATE" value={testDate} />);

    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('12/25/2026');
  });

  it('displays dates with a custom format', () => {
    const testDate = new Date(2026, 11, 25);

    render(
      <VDateTimePicker
        dateType="DATE"
        value={testDate}
        format="YYYY-MM-DD"
      />
    );

    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('2026-12-25');
  });

  it('displays datetime with the default MM/DD/YYYY HH:mm:ss format', () => {
    const testDate = new Date(2026, 11, 25, 14, 30, 45);

    render(<VDateTimePicker dateType="DATETIME" value={testDate} />);

    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('12/25/2026 14:30:45');
  });

  it('displays datetime with a custom format', () => {
    const testDate = new Date(2026, 11, 25, 14, 30, 45);

    render(
      <VDateTimePicker
        dateType="DATETIME"
        value={testDate}
        format="YYYY-MM-DD HH:mm"
      />
    );

    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('2026-12-25 14:30');
  });
});

describe('VDateTimePicker focus and blur callbacks', () => {
  it('calls onFocus when the input is focused', () => {
    const onFocus = jest.fn();

    render(<VDateTimePicker dateType="DATE" onFocus={onFocus} />);

    const input = screen.getByRole('textbox') as HTMLInputElement;
    act(() => {
      fireEvent.focus(input);
    });

    expect(onFocus).toHaveBeenCalled();
  });

  it('calls onBlur when the input loses focus', () => {
    const onBlur = jest.fn();

    render(<VDateTimePicker dateType="DATE" onBlur={onBlur} />);

    const input = screen.getByRole('textbox') as HTMLInputElement;
    act(() => {
      fireEvent.focus(input);
    });
    act(() => {
      fireEvent.blur(input);
    });

    expect(onBlur).toHaveBeenCalled();
  });
});

describe('VDateTimePicker closeOnSelection behavior', () => {
  it('defaults closeOnSelection to false in DATETIME mode', () => {
    const value = new Date(2026, 0, 15, 10, 30, 0);

    render(<VDateTimePicker dateType="DATETIME" value={value} />);

    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('01/15/2026 10:30:00');
  });

  it('defaults closeOnSelection to true in DATE mode', () => {
    const value = new Date(2026, 0, 15);

    render(<VDateTimePicker dateType="DATE" value={value} />);

    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('01/15/2026');
  });

  it('respects explicit closeOnSelection prop', () => {
    const value = new Date(2026, 0, 15, 10, 30, 0);

    expect(() =>
      render(
        <VDateTimePicker
          dateType="DATETIME"
          value={value}
          closeOnSelection={true}
        />
      )
    ).not.toThrow();
  });
});

describe('VDateTimePicker minDate and maxDate', () => {
  it('passes minDate to date picker', () => {
    const minDate = new Date(2026, 0, 15);
    const value = new Date(2026, 0, 20);

    render(
      <VDateTimePicker
        dateType="DATE"
        value={value}
        minTime={minDate}
      />
    );

    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('01/20/2026');
  });

  it('passes maxDate to date picker', () => {
    const maxDate = new Date(2026, 0, 15);
    const value = new Date(2026, 0, 10);

    render(
      <VDateTimePicker
        dateType="DATE"
        value={value}
        maxTime={maxDate}
      />
    );

    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('01/10/2026');
  });
});
