/**
 * @jest-environment jsdom-fourteen
 */
import React from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { Classes } from '@blueprintjs/core';
import { VColorPicker } from './ColorPicker';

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

// Blueprint 3 behavior baselines for VColorPicker before the Blueprint 6 migration.

describe('VColorPicker opens on click', () => {
  it('renders with SketchPicker type', () => {
    const onChange = jest.fn();

    expect(() =>
      render(
        <VColorPicker
          Color="#ff0000"
          typePickerColor="SketchPicker"
          onChange={onChange}
        />
      )
    ).not.toThrow();
  });

  it('renders with ChromePicker type', () => {
    const onChange = jest.fn();

    expect(() =>
      render(
        <VColorPicker
          Color="#00ff00"
          typePickerColor="ChromePicker"
          onChange={onChange}
        />
      )
    ).not.toThrow();
  });

  it('opens popover when input is clicked', () => {
    const onChange = jest.fn();
    const { container } = render(
      <VColorPicker
        Color="#ff0000"
        typePickerColor="SketchPicker"
        onChange={onChange}
      />
    );

    const colorInput = container.querySelector('.gsi-input-color') as HTMLElement;
    expect(colorInput).toBeInTheDocument();

    act(() => {
      fireEvent.click(colorInput);
    });

    const popover = document.querySelector(`.${Classes.POPOVER}`);
    expect(popover).toBeInTheDocument();
  });

  it('does not render popover when disable is true', () => {
    const onChange = jest.fn();
    const { container } = render(
      <VColorPicker
        Color="#ff0000"
        typePickerColor="SketchPicker"
        onChange={onChange}
        disable={true}
      />
    );

    const colorInput = container.querySelector('.gsi-input-color');
    expect(colorInput).not.toBeInTheDocument();
  });
});

describe('VColorPicker add button behavior', () => {
  it('renders without add button by default', () => {
    const onChange = jest.fn();
    const { container } = render(
      <VColorPicker
        Color="#ff0000"
        typePickerColor="SketchPicker"
        onChange={onChange}
      />
    );

    const colorInput = container.querySelector('.gsi-input-color') as HTMLElement;
    expect(colorInput).toBeInTheDocument();
  });

  it('renders add button when provided', () => {
    const onChange = jest.fn();
    const { container } = render(
      <VColorPicker
        Color="#ff0000"
        typePickerColor="SketchPicker"
        onChange={onChange}
        addButton={{
          text: 'Add Color',
          intent: 'primary'
        }}
      />
    );

    const colorInput = container.querySelector('.gsi-input-color') as HTMLElement;
    expect(colorInput).toBeInTheDocument();
  });
});

describe('VColorPicker onChange callback', () => {
  it('accepts onChange callback', () => {
    const onChange = jest.fn();

    expect(() =>
      render(
        <VColorPicker
          Color="#ff0000"
          typePickerColor="SketchPicker"
          onChange={onChange}
        />
      )
    ).not.toThrow();
  });
});

describe('VColorPicker popover position', () => {
  it('accepts position prop', () => {
    const onChange = jest.fn();

    expect(() =>
      render(
        <VColorPicker
          Color="#ff0000"
          typePickerColor="SketchPicker"
          onChange={onChange}
          position="bottom"
        />
      )
    ).not.toThrow();
  });

  it('accepts boundary prop', () => {
    const onChange = jest.fn();

    expect(() =>
      render(
        <VColorPicker
          Color="#ff0000"
          typePickerColor="SketchPicker"
          onChange={onChange}
          boundary="viewport"
        />
      )
    ).not.toThrow();
  });
});

