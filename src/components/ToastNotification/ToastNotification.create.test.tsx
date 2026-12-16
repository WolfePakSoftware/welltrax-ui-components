/**
 * @jest-environment jsdom-fourteen
 */
import { screen } from '@testing-library/react';
import { OverlayToaster } from '@blueprintjs/core';
import { showToastNotification } from './VToastNotification';

it('creates one toaster with the createRoot based create and shows every toast', async () => {
  const create = jest.spyOn(OverlayToaster, 'create');
  showToastNotification({ message: 'First', type: 'success', className: 'first-class' });
  showToastNotification({ message: 'Second', type: 'danger', className: 'second-class' });

  const first = await screen.findByText('First');
  const second = await screen.findByText('Second');

  expect(create).toHaveBeenCalledTimes(1);
  expect(document.querySelector('.bp6-toast-container')).toHaveClass('first-class');
  expect(first.closest('.bp6-toast')).toHaveClass('bp6-intent-success', 'first-class');
  expect(second.closest('.bp6-toast')).toHaveClass('bp6-intent-danger', 'second-class');
});
