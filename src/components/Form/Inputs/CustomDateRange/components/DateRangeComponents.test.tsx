import React, { useRef } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { useClickAway } from 'react-use';

const TestComponent = ({ onClickAway }: { onClickAway: () => void }) => {
  const ref = useRef<HTMLDivElement>(null);
  useClickAway(ref, onClickAway);
  return (
    <div>
      <div ref={ref} data-testid="inside">
        Inside
      </div>
      <div data-testid="outside">Outside</div>
    </div>
  );
};

it('calls handler on click outside, not on click inside', () => {
  const onClickAway = jest.fn();
  const { getByTestId } = render(<TestComponent onClickAway={onClickAway} />);
  fireEvent.mouseDown(getByTestId('inside'));
  expect(onClickAway).not.toHaveBeenCalled();
  fireEvent.mouseDown(getByTestId('outside'));
  expect(onClickAway).toHaveBeenCalledTimes(1);
});

it('removes listeners on unmount', () => {
  const removeEventListener = jest.spyOn(document, 'removeEventListener');
  const onClickAway = jest.fn();
  const { unmount } = render(<TestComponent onClickAway={onClickAway} />);
  unmount();
  expect(removeEventListener).toHaveBeenCalled();
});
