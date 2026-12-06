/**
 * @jest-environment jsdom-fourteen
 */
import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { Classes, MenuItem } from '@blueprintjs/core';
import { VMultiSelect } from './VMultiSelect';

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

const MultiSelect = VMultiSelect.ofType<string>();

const renderMultiSelect = () => {
  const { container } = render(
    <MultiSelect
      items={['Alpha', 'Bravo']}
      selectedItems={[]}
      itemRenderer={(item, { handleClick, modifiers }) => (
        <MenuItem
          key={item}
          text={item}
          active={modifiers.active}
          onClick={handleClick}
        />
      )}
      tagRenderer={item => item}
      onItemSelect={() => {}}
    />
  );
  const input = screen.getByRole('textbox');
  const isOpen = () =>
    !!container.querySelector(`.${Classes.POPOVER_TARGET}.${Classes.POPOVER_OPEN}`);
  // Browsers send both key and keyCode (which).
  const press = (key: string, keyCode: number, isComposing = false) =>
    act(() => {
      fireEvent.keyDown(input, { key, keyCode, isComposing, which: keyCode });
    });
  return { input, isOpen, press };
};

describe('VMultiSelect keyboard', () => {
  it('opens on a typed key and shows the list', () => {
    const { isOpen, press } = renderMultiSelect();
    expect(isOpen()).toBe(false);

    press('a', 65);

    expect(isOpen()).toBe(true);
    expect(screen.getByText('Bravo')).toBeInTheDocument();
  });

  it.each([
    ['Escape', 27],
    ['Tab', 9]
  ])('closes on %s', (key, keyCode) => {
    const { isOpen, press } = renderMultiSelect();
    press('a', 65);

    press(key as string, keyCode as number);

    expect(isOpen()).toBe(false);
  });

  it.each([
    ['Backspace', 8],
    ['ArrowLeft', 37],
    ['ArrowRight', 39]
  ])('stays closed on %s', (key, keyCode) => {
    const { isOpen, press } = renderMultiSelect();

    press(key as string, keyCode as number);

    expect(isOpen()).toBe(false);
  });

  it('treats a key an input method is composing as a typed key', () => {
    const { isOpen, press } = renderMultiSelect();
    press('a', 65);

    press('Escape', 229, true);
    expect(isOpen()).toBe(true);

    press('Escape', 27);
    press('ArrowLeft', 229);
    expect(isOpen()).toBe(true);
  });

  it('closes on Escape whose real key code arrives while composing, as before', () => {
    const { isOpen, press } = renderMultiSelect();
    press('a', 65);

    press('Escape', 27, true);

    expect(isOpen()).toBe(false);
  });
});

describe('VMultiSelect fill prop', () => {
  it('applies fill class to popover target when fill is true', () => {
    const { container } = render(
      <MultiSelect
        fill={true}
        items={['Alpha', 'Bravo']}
        selectedItems={[]}
        itemRenderer={(item, { handleClick, modifiers }) => (
          <MenuItem
            key={item}
            text={item}
            active={modifiers.active}
            onClick={handleClick}
          />
        )}
        tagRenderer={item => item}
        onItemSelect={() => {}}
      />
    );

    const popoverTarget = container.querySelector(`.${Classes.POPOVER_TARGET}`);
    expect(popoverTarget).toHaveClass(Classes.FILL);
  });

  it('does not apply fill class when fill is false', () => {
    const { container } = render(
      <MultiSelect
        fill={false}
        items={['Alpha', 'Bravo']}
        selectedItems={[]}
        itemRenderer={(item, { handleClick, modifiers }) => (
          <MenuItem
            key={item}
            text={item}
            active={modifiers.active}
            onClick={handleClick}
          />
        )}
        tagRenderer={item => item}
        onItemSelect={() => {}}
      />
    );

    const popoverTarget = container.querySelector(`.${Classes.POPOVER_TARGET}`);
    expect(popoverTarget).not.toHaveClass(Classes.FILL);
  });
});
