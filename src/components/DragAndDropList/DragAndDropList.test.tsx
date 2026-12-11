import React, { act } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { Classes } from '@blueprintjs/core';
import { DragAndDropList } from './DragAndDropList';
import { IDNDList } from './types';

const lists = (): IDNDList[] => [
  {
    id: 'available',
    label: 'Available',
    list: [
      { value: 'f1', label: 'Field One' },
      { value: 'f2', label: 'Field Two' }
    ]
  },
  { id: 'selected', label: 'Selected', list: [] }
];

afterEach(() => jest.useRealTimers());

it('reorders a field with the keyboard and reports the move', () => {
  jest.useFakeTimers();
  const onDragAndDrop = jest.fn();
  const { getByText } = render(
    <DragAndDropList list={lists()} onDragAndDrop={onDragAndDrop} />
  );
  const handle = getByText('Field One').closest(
    '[data-rfd-drag-handle-draggable-id]'
  ) as HTMLElement;
  expect(handle).toHaveAttribute('data-rfd-drag-handle-draggable-id', 'f1');
  handle.focus();
  fireEvent.keyDown(handle, { key: ' ', keyCode: 32 });
  act(() => jest.runOnlyPendingTimers());
  fireEvent.keyDown(handle, { key: 'ArrowDown', keyCode: 40 });
  act(() => jest.runOnlyPendingTimers());
  fireEvent.keyDown(handle, { key: ' ', keyCode: 32 });
  act(() => jest.runAllTimers());
  expect(onDragAndDrop).toHaveBeenCalledWith(
    expect.objectContaining({
      source: { droppableId: 'available', index: 0 },
      destination: { droppableId: 'available', index: 1 },
      draggableId: 'f1'
    })
  );
});

it('shows spinner when loading and hides items', () => {
  const loadingLists: IDNDList[] = [
    {
      id: 'loading-list',
      label: 'Loading List',
      list: [
        { value: 'item1', label: 'Item One' },
        { value: 'item2', label: 'Item Two' }
      ],
      loading: true
    }
  ];
  const { container, queryByText } = render(<DragAndDropList list={loadingLists} />);
  const spinner = container.querySelector(`.${Classes.SPINNER}`);
  expect(spinner).toBeInTheDocument();
  expect(queryByText('Item One')).not.toBeInTheDocument();
  expect(queryByText('Item Two')).not.toBeInTheDocument();
});

it('shows items when not loading', () => {
  const loadedLists: IDNDList[] = [
    {
      id: 'loaded-list',
      label: 'Loaded List',
      list: [
        { value: 'item1', label: 'Item One' },
        { value: 'item2', label: 'Item Two' }
      ],
      loading: false
    }
  ];
  const { getByText, container } = render(<DragAndDropList list={loadedLists} />);
  expect(getByText('Item One')).toBeInTheDocument();
  expect(getByText('Item Two')).toBeInTheDocument();
  const spinner = container.querySelector(`.${Classes.SPINNER}`);
  expect(spinner).not.toBeInTheDocument();
});

it('switches from loading to loaded and shows items', () => {
  const loadingLists: IDNDList[] = [
    {
      id: 'switching-list',
      label: 'Switching List',
      list: [
        { value: 'item1', label: 'Item One' },
        { value: 'item2', label: 'Item Two' }
      ],
      loading: true
    }
  ];
  const { rerender, container, queryByText, getByText } = render(
    <DragAndDropList list={loadingLists} />
  );
  expect(container.querySelector(`.${Classes.SPINNER}`)).toBeInTheDocument();
  expect(queryByText('Item One')).not.toBeInTheDocument();

  const loadedLists: IDNDList[] = [
    {
      id: 'switching-list',
      label: 'Switching List',
      list: [
        { value: 'item1', label: 'Item One' },
        { value: 'item2', label: 'Item Two' }
      ],
      loading: false
    }
  ];
  rerender(<DragAndDropList list={loadedLists} />);
  expect(getByText('Item One')).toBeInTheDocument();
  expect(getByText('Item Two')).toBeInTheDocument();
  expect(container.querySelector(`.${Classes.SPINNER}`)).not.toBeInTheDocument();
});

it('attaches drag and drop ref while loading', () => {
  const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  const loadingLists: IDNDList[] = [
    {
      id: 'ref-test-list',
      label: 'Ref Test List',
      list: [
        { value: 'item1', label: 'Item One' },
        { value: 'item2', label: 'Item Two' }
      ],
      loading: true
    }
  ];
  render(<DragAndDropList list={loadingLists} />);

  const innerRefErrors = consoleErrorSpy.mock.calls.filter((call: any[]) =>
    call.some((arg: any) =>
      typeof arg === 'string' && arg.includes('provided.innerRef has not been provided')
    )
  );
  expect(innerRefErrors).toHaveLength(0);

  consoleErrorSpy.mockRestore();
});
