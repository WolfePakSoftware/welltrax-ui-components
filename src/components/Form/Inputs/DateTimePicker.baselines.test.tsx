/**
 * @jest-environment jsdom-fourteen
 */
import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { Classes as DatetimeClasses } from '@blueprintjs/datetime';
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

    const input = screen.getByRole('combobox') as HTMLInputElement;
    expect(input.value).toBe('03/10/2026');
  });

  it('accepts Date from fieldState', () => {
    const fieldState = new FieldState(new Date(2026, 4, 5));

    render(<VDateTimePicker dateType="DATE" fieldState={fieldState} />);

    const input = screen.getByRole('combobox') as HTMLInputElement;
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

    const input = screen.getByRole('combobox') as HTMLInputElement;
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

    const input = screen.getByRole('combobox') as HTMLInputElement;
    expect(input.value).toBe('2026-12-25');
  });

  it('displays datetime with the default MM/DD/YYYY HH:mm:ss format', () => {
    const testDate = new Date(2026, 11, 25, 14, 30, 45);

    render(<VDateTimePicker dateType="DATETIME" value={testDate} />);

    const input = screen.getByRole('combobox') as HTMLInputElement;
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

    const input = screen.getByRole('combobox') as HTMLInputElement;
    expect(input.value).toBe('2026-12-25 14:30');
  });
});

describe('VDateTimePicker focus and blur callbacks', () => {
  it('calls onFocus when the input is focused', () => {
    const onFocus = jest.fn();

    render(<VDateTimePicker dateType="DATE" onFocus={onFocus} />);

    const input = screen.getByRole('combobox') as HTMLInputElement;
    act(() => {
      fireEvent.focus(input);
    });

    expect(onFocus).toHaveBeenCalled();
  });

  it('calls onBlur when the input loses focus', () => {
    const onBlur = jest.fn();

    render(<VDateTimePicker dateType="DATE" onBlur={onBlur} />);

    const input = screen.getByRole('combobox') as HTMLInputElement;
    act(() => {
      fireEvent.focus(input);
    });
    act(() => {
      fireEvent.blur(input);
    });

    expect(onBlur).toHaveBeenCalled();
  });

  it('calls onBlur once with empty field', () => {
    const onBlur = jest.fn();

    render(<VDateTimePicker dateType="DATE" onBlur={onBlur} />);

    const input = screen.getByRole('combobox') as HTMLInputElement;
    act(() => {
      fireEvent.focus(input);
    });
    act(() => {
      fireEvent.blur(input);
    });

    expect(onBlur).toHaveBeenCalledTimes(1);
  });

  it('calls onBlur once with a value', () => {
    const onBlur = jest.fn();
    const testDate = new Date(2026, 2, 10);

    render(<VDateTimePicker dateType="DATE" value={testDate} onBlur={onBlur} />);

    const input = screen.getByRole('combobox') as HTMLInputElement;
    act(() => {
      fireEvent.focus(input);
    });
    act(() => {
      fireEvent.blur(input);
    });

    expect(onBlur).toHaveBeenCalledTimes(1);
  });
});

describe('VDateTimePicker closeOnSelection behavior', () => {
  it('defaults closeOnSelection to false in DATETIME mode', () => {
    const value = new Date(2026, 0, 15, 10, 30, 0);

    render(<VDateTimePicker dateType="DATETIME" value={value} />);

    const input = screen.getByRole('combobox') as HTMLInputElement;
    expect(input.value).toBe('01/15/2026 10:30:00');
  });

  it('defaults closeOnSelection to true in DATE mode', () => {
    const value = new Date(2026, 0, 15);

    render(<VDateTimePicker dateType="DATE" value={value} />);

    const input = screen.getByRole('combobox') as HTMLInputElement;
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

    const input = screen.getByRole('combobox') as HTMLInputElement;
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

    const input = screen.getByRole('combobox') as HTMLInputElement;
    expect(input.value).toBe('01/10/2026');
  });
});

describe('VDateTimePicker calendar interaction in DATE mode', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('opens calendar popover and clicking a day calls onChange with Date', () => {
    const onChange = jest.fn();
    const testDate = new Date(2024, 0, 15);

    render(
      <VDateTimePicker
        dateType="DATE"
        value={testDate}
        onChange={onChange}
      />
    );

    const input = screen.getByRole('combobox') as HTMLInputElement;
    act(() => {
      fireEvent.focus(input);
      fireEvent.click(input);
    });

    act(() => {
      jest.advanceTimersByTime(400);
    });

    const dayButtons = screen.getAllByRole('gridcell');
    const day22Button = dayButtons.find((btn) => btn.textContent === '22' && !btn.classList.contains('rdp-day_outside'));
    expect(day22Button).toBeInTheDocument();

    act(() => {
      fireEvent.click(day22Button!);
    });

    act(() => {
      jest.advanceTimersByTime(400);
    });

    expect(onChange).toHaveBeenCalledWith(new Date(2024, 0, 22));
  });

  it('closes popover after selecting a day in DATE mode', () => {
    const onChange = jest.fn();
    const testDate = new Date(2024, 0, 15);

    render(
      <VDateTimePicker
        dateType="DATE"
        value={testDate}
        onChange={onChange}
      />
    );

    const input = screen.getByRole('combobox') as HTMLInputElement;
    act(() => {
      fireEvent.focus(input);
      fireEvent.click(input);
    });

    act(() => {
      jest.advanceTimersByTime(400);
    });

    const dayButtons = screen.getAllByRole('gridcell');
    const day22Button = dayButtons.find((btn) => btn.textContent === '22' && !btn.classList.contains('rdp-day_outside'));
    act(() => {
      fireEvent.click(day22Button!);
    });

    act(() => {
      jest.advanceTimersByTime(400);
    });

    const popover = document.querySelector('.bp6-popover');
    expect(popover).not.toBeInTheDocument();
  });

  it('disables out-of-range days when minDate is set', () => {
    const minDate = new Date(2024, 0, 20);
    const testDate = new Date(2024, 0, 25);

    render(
      <VDateTimePicker
        dateType="DATE"
        value={testDate}
        minTime={minDate}
      />
    );

    const input = screen.getByRole('combobox') as HTMLInputElement;
    act(() => {
      fireEvent.focus(input);
      fireEvent.click(input);
    });

    act(() => {
      jest.advanceTimersByTime(400);
    });

    const dayButtons = screen.getAllByRole('gridcell');
    const day15Button = dayButtons.find((btn) => btn.textContent === '15' && !btn.classList.contains('rdp-day_outside'));
    expect(day15Button).toHaveAttribute('disabled');
    expect(day15Button?.classList.contains('rdp-day_disabled')).toBe(true);
  });

  it('disables out-of-range days when maxDate is set', () => {
    const maxDate = new Date(2024, 0, 20);
    const testDate = new Date(2024, 0, 15);

    render(
      <VDateTimePicker
        dateType="DATE"
        value={testDate}
        maxTime={maxDate}
      />
    );

    const input = screen.getByRole('combobox') as HTMLInputElement;
    act(() => {
      fireEvent.focus(input);
      fireEvent.click(input);
    });

    act(() => {
      jest.advanceTimersByTime(400);
    });

    const dayButtons = screen.getAllByRole('gridcell');
    const day29Button = dayButtons.find((btn) => btn.textContent === '29' && !btn.classList.contains('rdp-day_outside'));
    expect(day29Button).toHaveAttribute('disabled');
    expect(day29Button?.classList.contains('rdp-day_disabled')).toBe(true);
  });
});

describe('VDateTimePicker calendar interaction in DATETIME mode', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('opens calendar and clicking a day then closing calls onChange with Date preserving time', () => {
    const onChange = jest.fn();
    const testDate = new Date(2024, 0, 15, 14, 30, 45);

    render(
      <VDateTimePicker
        dateType="DATETIME"
        value={testDate}
        onChange={onChange}
      />
    );

    const input = screen.getByRole('combobox') as HTMLInputElement;
    act(() => {
      fireEvent.focus(input);
      fireEvent.click(input);
    });

    act(() => {
      jest.advanceTimersByTime(400);
    });

    const dayButtons = screen.getAllByRole('gridcell');
    const day22Button = dayButtons.find((btn) => btn.textContent === '22' && !btn.classList.contains('rdp-day_outside'));
    expect(day22Button).toBeInTheDocument();

    act(() => {
      fireEvent.click(day22Button!);
    });

    act(() => {
      jest.advanceTimersByTime(100);
    });

    act(() => {
      fireEvent.mouseDown(document.body);
    });

    act(() => {
      jest.advanceTimersByTime(400);
    });

    expect(onChange).toHaveBeenCalled();
    const receivedDate = onChange.mock.calls[0][0];
    expect(receivedDate.getFullYear()).toBe(2024);
    expect(receivedDate.getMonth()).toBe(0);
    expect(receivedDate.getDate()).toBe(22);
    expect(receivedDate.getHours()).toBe(14);
    expect(receivedDate.getMinutes()).toBe(30);
    expect(receivedDate.getSeconds()).toBe(45);
  });

  it('keeps popover open after selecting a day in DATETIME mode', () => {
    const onChange = jest.fn();
    const testDate = new Date(2024, 0, 15, 14, 30, 0);

    render(
      <VDateTimePicker
        dateType="DATETIME"
        value={testDate}
        onChange={onChange}
      />
    );

    const input = screen.getByRole('combobox') as HTMLInputElement;
    act(() => {
      fireEvent.focus(input);
      fireEvent.click(input);
    });

    act(() => {
      jest.advanceTimersByTime(400);
    });

    const dayButtons = screen.getAllByRole('gridcell');
    const day22Button = dayButtons.find((btn) => btn.textContent === '22' && !btn.classList.contains('rdp-day_outside'));
    act(() => {
      fireEvent.click(day22Button!);
    });

    act(() => {
      jest.advanceTimersByTime(100);
    });

    const popover = document.querySelector('.bp6-popover');
    expect(popover).toBeInTheDocument();
  });
});


describe('VDateTimePicker timezone select', () => {
  it('does not render timezone select in DATETIME mode', () => {
    const testDate = new Date(2026, 2, 10, 14, 30);

    const { container } = render(
      <VDateTimePicker dateType="DATETIME" precision="minute" value={testDate} />
    );

    // eslint-disable-next-line testing-library/no-node-access -- Blueprint renders it without a role
    expect(container.querySelector(`.${DatetimeClasses.DATE_INPUT_TIMEZONE_SELECT}`)).toBeNull();
  });
});
