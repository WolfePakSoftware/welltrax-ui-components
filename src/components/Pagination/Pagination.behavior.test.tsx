import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { RCPagination } from './Pagination';

function choosePageSize(container: HTMLElement, size: string) {
  const nativeSelect = container.querySelector('select');
  if (nativeSelect) {
    fireEvent.change(nativeSelect, { target: { value: size } });
    return;
  }

  const trigger = screen.queryByRole('button', { name: /page size/i });
  if (trigger) {
    fireEvent.click(trigger);
    const option = screen.getByRole('option', { name: new RegExp(`${size}\\s*/\\s*page`, 'i') });
    fireEvent.click(option);
  }
}

describe('Pagination page size picker behavior', () => {
  it('shows the current page size', () => {
    const { container } = render(
      <RCPagination
        total={100}
        pageSize={20}
        showSizeChanger={true}
        pageSizeOptions={['10', '20', '50']}
      />
    );
    expect(container.textContent).toMatch(/20\s*\/\s*page/);
  });

  it('calls onShowSizeChange when a size is chosen', () => {
    const handleSizeChange = jest.fn();
    const { container } = render(
      <RCPagination
        total={100}
        current={1}
        pageSize={20}
        showSizeChanger={true}
        pageSizeOptions={['10', '20', '50']}
        onShowSizeChange={handleSizeChange}
      />
    );

    choosePageSize(container, '50');

    expect(handleSizeChange).toHaveBeenCalledWith(1, 50);
  });

  it('hides the picker when showSizeChanger is false', () => {
    const { container } = render(
      <RCPagination
        total={100}
        pageSize={20}
        showSizeChanger={false}
        pageSizeOptions={['10', '20', '50']}
      />
    );

    const nativeSelect = container.querySelector('select');
    const blueprintTrigger = screen.queryByRole('button', { name: /page size/i });

    expect(nativeSelect).toBeNull();
    expect(blueprintTrigger).toBeNull();
  });

  it('disables the picker when disabled is true', () => {
    const { container } = render(
      <RCPagination
        total={100}
        current={1}
        pageSize={20}
        disabled={true}
        showSizeChanger={true}
        pageSizeOptions={['10', '20', '50']}
        onChange={() => {}}
      />
    );

    const nativeSelect = container.querySelector('select');
    if (nativeSelect) {
      expect(nativeSelect).toBeDisabled();
    }

    const blueprintTrigger = screen.queryByRole('button', { name: /page size/i });
    if (blueprintTrigger) {
      expect(blueprintTrigger).toBeDisabled();
    }
  });
});

describe('Pagination page size picker behavior shared with the Blueprint 3 picker', () => {
  const picker = (container: HTMLElement) =>
    (container.querySelector('select') as HTMLElement | null) ?? screen.getByRole('button', { name: /page size/i });

  it('keeps focus on the picker after a size is chosen', async () => {
    const { container } = render(
      <RCPagination total={100} current={1} pageSize={20} showSizeChanger={true} pageSizeOptions={['10', '20', '50']} />
    );
    picker(container).focus();
    choosePageSize(container, '50');
    await act(() => new Promise(resolve => setTimeout(resolve, 50)));
    expect(container.querySelector('.rc-pagination-options')).toContainElement(document.activeElement as HTMLElement);
  });

  it('keeps focus on the picker after Escape', async () => {
    const { container } = render(
      <RCPagination total={100} current={1} pageSize={20} showSizeChanger={true} pageSizeOptions={['10', '20', '50']} />
    );
    picker(container).focus();
    fireEvent.keyDown(document.activeElement as Element, { key: 'Escape' });
    await act(() => new Promise(resolve => setTimeout(resolve, 50)));
    expect(container.querySelector('.rc-pagination-options')).toContainElement(document.activeElement as HTMLElement);
  });
});
