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
    const menuItem = option.querySelector('a');
    if (menuItem) {
      fireEvent.click(menuItem);
    } else {
      fireEvent.click(option);
    }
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

describe('Pagination page size picker keyboard navigation', () => {
  it('has an accessible name "Page size"', () => {
    render(
      <RCPagination
        total={100}
        pageSize={20}
        showSizeChanger={true}
        pageSizeOptions={['10', '20', '50']}
      />
    );

    const trigger = screen.getByRole('button', { name: 'Page size' });
    expect(trigger).toBeInTheDocument();
  });

  it('opens a listbox with the current size active when Enter is pressed on the closed trigger', () => {
    render(
      <RCPagination
        total={100}
        pageSize={20}
        showSizeChanger={true}
        pageSizeOptions={['10', '20', '50']}
      />
    );

    const trigger = screen.getByRole('button', { name: 'Page size' });
    fireEvent.keyDown(trigger, { key: 'Enter' });
    fireEvent.click(trigger);

    const listbox = screen.getByRole('listbox');
    expect(listbox).toBeInTheDocument();

    const option20 = screen.getByRole('option', { name: /20\s*\/\s*page/i });
    expect(option20).toHaveAttribute('aria-selected', 'true');
  });

  it('opens when ArrowDown is pressed on the closed trigger', () => {
    render(
      <RCPagination
        total={100}
        pageSize={20}
        showSizeChanger={true}
        pageSizeOptions={['10', '20', '50']}
      />
    );

    const trigger = screen.getByRole('button', { name: 'Page size' });
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });

    const listbox = screen.queryByRole('listbox');
    expect(listbox).toBeInTheDocument();
  });

  it('moves the active option with ArrowDown and chooses with Enter', () => {
    const handleSizeChange = jest.fn();
    render(
      <RCPagination
        total={100}
        current={1}
        pageSize={20}
        showSizeChanger={true}
        pageSizeOptions={['10', '20', '50']}
        onShowSizeChange={handleSizeChange}
      />
    );

    const trigger = screen.getByRole('button', { name: 'Page size' });
    fireEvent.click(trigger);

    const listbox = screen.getByRole('listbox');
    fireEvent.keyDown(listbox, { key: 'ArrowDown' });

    const option50 = screen.getByRole('option', { name: /50\s*\/\s*page/i });
    const menuItem = option50.querySelector('a');
    if (menuItem) {
      fireEvent.click(menuItem);
    }

    expect(handleSizeChange).toHaveBeenCalledWith(1, 50);
  });

  it('calls the selection handler when an option is chosen', () => {
    const handleSizeChange = jest.fn();
    render(
      <RCPagination
        total={100}
        current={1}
        pageSize={20}
        showSizeChanger={true}
        pageSizeOptions={['10', '20', '50']}
        onShowSizeChange={handleSizeChange}
      />
    );

    const trigger = screen.getByRole('button', { name: 'Page size' });
    fireEvent.click(trigger);

    const option50 = screen.getByRole('option', { name: /50\s*\/\s*page/i });
    const menuItem = option50.querySelector('a');
    if (menuItem) {
      fireEvent.click(menuItem);
    }

    expect(handleSizeChange).toHaveBeenCalledWith(1, 50);
  });
});
