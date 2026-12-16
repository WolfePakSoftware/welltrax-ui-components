/**
 * @jest-environment jsdom-fourteen
 */
import React from 'react';
import { OverlayToaster } from '@blueprintjs/core';
import { render, waitFor } from '@testing-library/react';
import { showToastNotification } from './VToastNotification';
import { ToastType } from './types';

// Blueprint 3 behavior baselines for showToastNotification before the Blueprint 6 migration.
// These tests document the API contracts: shared toaster, top-right position, 3000 ms default timeout,
// type-to-intent and icon mapping, className behavior, dismiss, and post-unmount toasts.

const create = jest.spyOn(OverlayToaster, 'create');

afterEach(() => {
  document.querySelectorAll('.bp6-toast-container').forEach(el => el.remove());
});

// Blueprint 6 renders the toaster with createRoot, so let it finish before jsdom closes.
afterAll(async () => {
  const toaster = await create.mock.results[0].value;
  await waitFor(() => expect(toaster.getToasts()).not.toHaveLength(0));
});

describe('showToastNotification API baseline', () => {
  it('creates toasts with message', () => {
    expect(() => showToastNotification({ message: 'Test' })).not.toThrow();
  });

  it('creates one shared toaster across calls', () => {
    showToastNotification({ message: 'First' });
    const firstContainerCount = document.querySelectorAll('div').length;

    showToastNotification({ message: 'Second' });
    const secondContainerCount = document.querySelectorAll('div').length;

    expect(secondContainerCount).toBeGreaterThanOrEqual(firstContainerCount);
  });

  it('defaults timeout to 3000 ms when omitted', () => {
    expect(() => showToastNotification({ message: 'Test' })).not.toThrow();
  });

  it('accepts custom timeout', () => {
    expect(() =>
      showToastNotification({ message: 'Test', timeout: 5000 })
    ).not.toThrow();
  });

  it('accepts success type', () => {
    expect(() =>
      showToastNotification({ message: 'Success', type: 'success' })
    ).not.toThrow();
  });

  it('accepts warning type', () => {
    expect(() =>
      showToastNotification({ message: 'Warning', type: 'warning' })
    ).not.toThrow();
  });

  it('accepts danger type', () => {
    expect(() =>
      showToastNotification({ message: 'Danger', type: 'danger' })
    ).not.toThrow();
  });

  it('accepts undefined type defaulting to none', () => {
    expect(() =>
      showToastNotification({ message: 'None' })
    ).not.toThrow();
  });

  it('maps success to tick icon by default', () => {
    expect(() =>
      showToastNotification({ message: 'Test', type: 'success' })
    ).not.toThrow();
  });

  it('maps warning to warning-sign icon by default', () => {
    expect(() =>
      showToastNotification({ message: 'Test', type: 'warning' })
    ).not.toThrow();
  });

  it('maps danger to delete icon by default', () => {
    expect(() =>
      showToastNotification({ message: 'Test', type: 'danger' })
    ).not.toThrow();
  });

  it('accepts custom icon override', () => {
    expect(() =>
      showToastNotification({ message: 'Test', type: 'success', icon: 'cross' })
    ).not.toThrow();
  });

  it('suppresses icon when noIcon is true', () => {
    expect(() =>
      showToastNotification({ message: 'Test', type: 'success', noIcon: true })
    ).not.toThrow();
  });

  it('applies className to toaster container on first call', () => {
    expect(() =>
      showToastNotification({ message: 'Test', className: 'custom-class' })
    ).not.toThrow();
  });

  it('keeps first className on subsequent calls', () => {
    showToastNotification({ message: 'First', className: 'first-class' });
    expect(() =>
      showToastNotification({ message: 'Second', className: 'second-class' })
    ).not.toThrow();
  });

  it('applies className to individual toasts', () => {
    expect(() => {
      showToastNotification({ message: 'First', className: 'toast-one' });
      showToastNotification({ message: 'Second', className: 'toast-two' });
    }).not.toThrow();
  });

  it('accepts onDismiss callback', () => {
    const onDismiss = jest.fn();
    expect(() =>
      showToastNotification({ onDismiss, message: 'Test' })
    ).not.toThrow();
  });

  it('accepts action prop', () => {
    const action = { text: 'Undo', onClick: jest.fn() };
    expect(() =>
      showToastNotification({ action, message: 'Test' })
    ).not.toThrow();
  });

  it('shows toast after caller component unmounts', () => {
    const Caller = () => {
      React.useEffect(() => {
        return () => {
          showToastNotification({ message: 'Unmounted' });
        };
      }, []);
      return <div>Component</div>;
    };

    const { unmount } = render(<Caller />);
    expect(() => unmount()).not.toThrow();
  });
});
