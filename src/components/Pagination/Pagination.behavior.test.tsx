import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { RCPagination } from './Pagination';

const OPTIONS = ['10', '20', '50'];

const renderPager = (props: any = {}) =>
  render(<RCPagination total={100} current={1} pageSize={20} showSizeChanger={true} pageSizeOptions={OPTIONS} {...props} />);

// The picker as a user reaches it: the native select today, the combobox button before Blueprint 6 and after this fix
const picker = (container: HTMLElement) =>
  (container.querySelector('select') as HTMLElement | null) ?? screen.getByRole('combobox', { name: /page size/i });

// Keys go to whatever has focus, as in a browser
const press = (key: string) => fireEvent.keyDown(document.activeElement as Element, { key });

const settle = () => act(() => new Promise(resolve => setTimeout(resolve, 400)));

function choosePageSize(container: HTMLElement, size: string) {
  const nativeSelect = container.querySelector('select');
  if (nativeSelect) {
    fireEvent.change(nativeSelect, { target: { value: size } });
    return;
  }
  fireEvent.click(picker(container));
  fireEvent.click(screen.getByRole('option', { name: `${size} / page` }));
}

const focusIsInPicker = (container: HTMLElement) =>
  expect(container.querySelector('.rc-pagination-options')).toContainElement(document.activeElement as HTMLElement);

describe('Pagination page size picker behavior shared with the Blueprint 3 picker', () => {
  it('shows the current page size', () => {
    const { container } = renderPager();
    expect(container.textContent).toMatch(/20 \/ page/);
  });

  it('reports the chosen size', () => {
    const onShowSizeChange = jest.fn();
    const { container } = renderPager({ onShowSizeChange });
    choosePageSize(container, '50');
    expect(onShowSizeChange).toHaveBeenCalledWith(1, 50);
  });

  it('has no picker when showSizeChanger is false', () => {
    const { container } = renderPager({ showSizeChanger: false });
    expect(container.querySelector('select')).toBeNull();
    expect(screen.queryByRole('combobox')).toBeNull();
  });

  it('cannot change size when disabled', () => {
    const { container } = renderPager({ disabled: true });
    expect(picker(container)).toBeDisabled();
  });

  it('keeps focus on the picker after a size is chosen', async () => {
    const { container } = renderPager();
    picker(container).focus();
    choosePageSize(container, '50');
    await settle();
    focusIsInPicker(container);
  });
});

describe('Pagination page size picker keys as before Blueprint 6', () => {
  it('is a combobox named by its label and its value', () => {
    renderPager();
    expect(screen.getByRole('combobox', { name: 'Page size 20 / page' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('takes its name from pageSizeLabel, so the app can pass a translation', () => {
    renderPager({ pageSizeLabel: 'Tamaño de página' });
    expect(screen.getByRole('combobox', { name: 'Tamaño de página 20 / page' })).toBeInTheDocument();
  });

  it('opens with Enter, the current size active and selected', async () => {
    const { container } = renderPager();
    picker(container).focus();
    press('Enter');
    await settle();
    const combobox = screen.getByRole('combobox', { name: /page size/i });
    expect(combobox).toHaveAttribute('aria-expanded', 'true');
    const current = screen.getByRole('option', { name: '20 / page' });
    expect(current).toHaveAttribute('aria-selected', 'true');
    expect(combobox).toHaveAttribute('aria-activedescendant', current.id);
  });

  it('moves with ArrowDown and chooses with Enter, keeping focus', async () => {
    const onShowSizeChange = jest.fn();
    const { container } = renderPager({ onShowSizeChange });
    picker(container).focus();
    press('Enter');
    await settle();
    press('ArrowDown');
    await settle();
    expect(screen.getByRole('combobox', { name: /page size/i })).toHaveAttribute(
      'aria-activedescendant',
      screen.getByRole('option', { name: '50 / page' }).id
    );
    press('Enter');
    await settle();
    expect(onShowSizeChange).toHaveBeenCalledWith(1, 50);
    expect(screen.getByRole('combobox', { name: /page size/i })).toHaveAttribute('aria-expanded', 'false');
    focusIsInPicker(container);
  });

  it('opens with ArrowDown when closed', async () => {
    const { container } = renderPager();
    picker(container).focus();
    press('ArrowDown');
    await settle();
    expect(screen.getByRole('combobox', { name: /page size/i })).toHaveAttribute('aria-expanded', 'true');
  });

  it('closes with Escape and keeps focus', async () => {
    const { container } = renderPager();
    picker(container).focus();
    press('Enter');
    await settle();
    press('Escape');
    await settle();
    expect(screen.getByRole('combobox', { name: /page size/i })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('listbox')).toBeNull();
    focusIsInPicker(container);
  });
});
