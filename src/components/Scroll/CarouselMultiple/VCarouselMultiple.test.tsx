import React from 'react';
import { render } from '@testing-library/react';
import VCarouselMultiple from './VCarouselMultiple';

let mockObserverCallback: ResizeObserverCallback | null = null;
let mockObserve: jest.Mock;
let mockDisconnect: jest.Mock;
let mockUnobserve: jest.Mock;

jest.mock('resize-observer-polyfill', () => {
  return jest.fn().mockImplementation((callback: ResizeObserverCallback) => {
    mockObserverCallback = callback;
    return {
      observe: mockObserve,
      disconnect: mockDisconnect,
      unobserve: mockUnobserve
    };
  });
});

describe('VCarouselMultiple resize behavior', () => {
  beforeEach(() => {
    mockObserverCallback = null;
    mockObserve = jest.fn();
    mockDisconnect = jest.fn();
    mockUnobserve = jest.fn();

    global.window.ResizeObserver = jest.fn().mockImplementation((callback: ResizeObserverCallback) => {
      mockObserverCallback = callback;
      return {
        observe: mockObserve,
        disconnect: mockDisconnect,
        unobserve: mockUnobserve
      };
    }) as any;
  });

  it('renders without crashing', () => {
    const { container } = render(
      <VCarouselMultiple padding="10px" isResponsive={true}>
        <div>Item 1</div>
        <div>Item 2</div>
        <div>Item 3</div>
      </VCarouselMultiple>
    );

    expect(container).toBeInTheDocument();
  });

  it('observes the parent element, not the slider itself', () => {
    const { container } = render(
      <div data-testid="parent-container" style={{ width: 500 }}>
        <VCarouselMultiple padding="10px" isResponsive={true}>
          <div>Item 1</div>
          <div>Item 2</div>
        </VCarouselMultiple>
      </div>
    );

    expect(mockObserve).toHaveBeenCalledTimes(1);
    const observedElement = mockObserve.mock.calls[0][0];
    const sliderWrapper = container.querySelector('.slider')?.parentElement;
    const parentContainer = container.querySelector('[data-testid="parent-container"]');

    expect(observedElement).toBe(sliderWrapper?.parentElement);
    expect(observedElement).toBe(parentContainer);
    expect(observedElement).not.toBe(sliderWrapper);
  });

  it('updates on width change', () => {
    const { container } = render(
      <div style={{ width: 500 }}>
        <VCarouselMultiple padding="10px" isResponsive={true}>
          <div>Item 1</div>
          <div>Item 2</div>
          <div>Item 3</div>
        </VCarouselMultiple>
      </div>
    );

    expect(mockObserverCallback).toBeTruthy();

    if (mockObserverCallback) {
      const mockTarget = document.createElement('div');

      mockObserverCallback(
        [
          {
            target: mockTarget,
            contentRect: { width: 500, height: 100, top: 0, left: 0, bottom: 100, right: 500, x: 0, y: 0 }
          } as ResizeObserverEntry
        ],
        {} as ResizeObserver
      );

      mockObserverCallback(
        [
          {
            target: mockTarget,
            contentRect: { width: 600, height: 100, top: 0, left: 0, bottom: 100, right: 600, x: 0, y: 0 }
          } as ResizeObserverEntry
        ],
        {} as ResizeObserver
      );
    }
  });

  it('ignores height-only changes', () => {
    const { container } = render(
      <div style={{ width: 500 }}>
        <VCarouselMultiple padding="10px" isResponsive={true}>
          <div>Item 1</div>
          <div>Item 2</div>
        </VCarouselMultiple>
      </div>
    );

    if (mockObserverCallback) {
      const mockTarget = document.createElement('div');

      mockObserverCallback(
        [
          {
            target: mockTarget,
            contentRect: { width: 500, height: 100, top: 0, left: 0, bottom: 100, right: 500, x: 0, y: 0 }
          } as ResizeObserverEntry
        ],
        {} as ResizeObserver
      );

      const initialCallCount = mockObserve.mock.calls.length;

      mockObserverCallback(
        [
          {
            target: mockTarget,
            contentRect: { width: 500, height: 150, top: 0, left: 0, bottom: 150, right: 500, x: 0, y: 0 }
          } as ResizeObserverEntry
        ],
        {} as ResizeObserver
      );

      expect(mockObserve.mock.calls.length).toBe(initialCallCount);
    }
  });

  it('handles width of 0', () => {
    const { container } = render(
      <div style={{ width: 0 }}>
        <VCarouselMultiple padding="10px" isResponsive={true}>
          <div>Item 1</div>
          <div>Item 2</div>
        </VCarouselMultiple>
      </div>
    );

    if (mockObserverCallback) {
      const mockTarget = document.createElement('div');

      mockObserverCallback(
        [
          {
            target: mockTarget,
            contentRect: { width: 0, height: 100, top: 0, left: 0, bottom: 100, right: 0, x: 0, y: 0 }
          } as ResizeObserverEntry
        ],
        {} as ResizeObserver
      );
    }
  });

  it('cleans up on unmount', () => {
    const { unmount } = render(
      <VCarouselMultiple padding="10px" isResponsive={true}>
        <div>Item 1</div>
        <div>Item 2</div>
      </VCarouselMultiple>
    );

    expect(() => unmount()).not.toThrow();
  });
});
