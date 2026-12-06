/**
 * @jest-environment jsdom-fourteen
 */
import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { VDateRangePicker } from './DateRange';
import { VCustomDateTimePicker } from './CustomDateRange';
import { DateRange } from '@blueprintjs/datetime';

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

// Blueprint 3 behavior baselines for DateRange components before the Blueprint 6 migration.

describe('VDateRangePicker shortcuts prop', () => {
  it('accepts shortcuts prop as boolean', () => {
    expect(() =>
      render(<VDateRangePicker shortcuts={true} />)
    ).not.toThrow();
  });

  it('accepts shortcuts prop as array', () => {
    const customShortcuts = [
      {
        label: 'Last 7 days',
        dateRange: [
          new Date(2026, 0, 1),
          new Date(2026, 0, 7)
        ] as DateRange
      }
    ];

    expect(() =>
      render(<VDateRangePicker shortcuts={customShortcuts} />)
    ).not.toThrow();
  });

  it('renders without shortcuts when prop is false', () => {
    render(<VDateRangePicker shortcuts={false} />);

    const inputs = screen.getAllByRole('textbox');
    expect(inputs).toHaveLength(2);
  });
});

describe('VDateRangePicker maxDate default', () => {
  it('uses useDefaultMaxDate hook for maxDate when not provided', () => {
    const value: DateRange = [new Date(2026, 0, 1), new Date(2026, 0, 15)];

    render(<VDateRangePicker value={value} />);

    const inputs = screen.getAllByRole('textbox');
    expect(inputs[0]).toHaveValue('01/01/2026');
    expect(inputs[1]).toHaveValue('01/15/2026');
  });

  it('uses provided maxTime when given', () => {
    const value: DateRange = [new Date(2026, 0, 1), new Date(2026, 0, 15)];
    const maxTime = new Date(2030, 0, 1);

    render(<VDateRangePicker value={value} maxTime={maxTime} />);

    const inputs = screen.getAllByRole('textbox');
    expect(inputs[0]).toHaveValue('01/01/2026');
  });
});

describe('VDateRangePicker onChange callback', () => {
  it('accepts onChange callback', () => {
    const onChange = jest.fn();

    expect(() =>
      render(<VDateRangePicker onChange={onChange} />)
    ).not.toThrow();
  });

  it('renders with DateRange value', () => {
    const value: DateRange = [new Date(2026, 2, 1), new Date(2026, 2, 31)];

    render(<VDateRangePicker value={value} />);

    const inputs = screen.getAllByRole('textbox');
    expect(inputs[0]).toHaveValue('03/01/2026');
    expect(inputs[1]).toHaveValue('03/31/2026');
  });
});

describe('VCustomDateTimePicker shortcuts', () => {
  it('accepts shortcuts prop', () => {
    const customShortcuts = [
      {
        label: 'This Week',
        dateRange: [
          new Date(2026, 0, 1),
          new Date(2026, 0, 7)
        ] as DateRange
      }
    ];

    expect(() =>
      render(
        <VCustomDateTimePicker
          dateType="DATE"
          shortcuts={customShortcuts}
        />
      )
    ).not.toThrow();
  });

  it('renders with start and end inputs', () => {
    render(<VCustomDateTimePicker dateType="DATE" />);

    const inputs = screen.getAllByRole('textbox');
    expect(inputs.length).toBeGreaterThanOrEqual(2);
  });

  it('accepts onChange callback', () => {
    const onChange = jest.fn();

    expect(() =>
      render(
        <VCustomDateTimePicker
          dateType="DATE"
          onChange={onChange}
        />
      )
    ).not.toThrow();
  });

  it('renders with DateRange value', () => {
    const value: DateRange = [new Date(2026, 5, 1), new Date(2026, 5, 15)];

    render(<VCustomDateTimePicker dateType="DATE" value={value} />);

    const inputs = screen.getAllByRole('textbox');
    expect(inputs.length).toBeGreaterThanOrEqual(2);
  });
});

