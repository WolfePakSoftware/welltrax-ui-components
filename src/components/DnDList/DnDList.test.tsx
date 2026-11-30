import React from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { DnDList } from './DnDList';
import { readFileSync } from 'fs';
import { join } from 'path';

const list = [
  { id: 'a', content: 'Alpha' },
  { id: 'b', content: 'Bravo' }
];

afterEach(() => jest.useRealTimers());

it('moves an item with the keyboard and reports the new order', () => {
  jest.useFakeTimers();
  const onDragAndDrop = jest.fn();
  const { getByText } = render(
    <DnDList direction="vertical" list={list} onDragAndDrop={onDragAndDrop} />
  );
  const handle = getByText('Alpha').closest(
    '[data-rfd-drag-handle-draggable-id]'
  ) as HTMLElement;
  expect(handle).toHaveAttribute('data-rfd-drag-handle-draggable-id', 'a');
  handle.focus();
  fireEvent.keyDown(handle, { key: ' ', keyCode: 32 });
  act(() => jest.runOnlyPendingTimers());
  fireEvent.keyDown(handle, { key: 'ArrowDown', keyCode: 40 });
  act(() => jest.runOnlyPendingTimers());
  fireEvent.keyDown(handle, { key: ' ', keyCode: 32 });
  act(() => jest.runAllTimers());
  expect(onDragAndDrop).toHaveBeenCalledWith([list[1], list[0]]);
});

it('uses --ui-dnd-background for default background (not --ui-muted-neutral-light)', () => {
  const styleFile = readFileSync(join(__dirname, 'style.tsx'), 'utf-8');
  expect(styleFile).toContain("'var(--ui-dnd-background)'");
  expect(styleFile).not.toContain("'var(--ui-muted-neutral-light)'");
});
