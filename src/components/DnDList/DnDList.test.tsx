import React, { act } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { DnDList } from './DnDList';
import { UIRoles } from '../theme/roles';
import { DnDListContainer } from './style';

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

it('uses --ui-dnd-background for default background (#eae8e8, not #e8e8e8)', () => {
  const { container } = render(
    <>
      <UIRoles />
      <DnDListContainer
        direction="vertical"
        isDragging={false}
        background={undefined}
        dragColor={undefined}
        padding={undefined}
        margin={undefined}
        width={undefined}
        height={undefined}
      />
    </>
  );

  const allStyles = Array.from(container.ownerDocument.querySelectorAll('style'))
    .map(s => s.textContent || '')
    .join('');

  expect(allStyles).toContain('--ui-dnd-background:#eae8e8');
  expect(allStyles).toMatch(/background:\s*var\(--ui-dnd-background\)/);
});
