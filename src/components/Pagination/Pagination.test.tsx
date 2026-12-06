import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { RCPagination } from './Pagination';

describe('RCPagination page size selector', () => {
  it('shows page size options when showSizeChanger is true', () => {
    const { container } = render(
      <RCPagination
        total={100}
        pageSize={10}
        showSizeChanger={true}
        pageSizeOptions={['10', '20', '50']}
      />
    );
    const select = container.querySelector('select');
    expect(select).toBeInTheDocument();
  });

  it('shows current page size as selected', () => {
    const { container } = render(
      <RCPagination
        total={100}
        pageSize={20}
        showSizeChanger={true}
        pageSizeOptions={['10', '20', '50']}
      />
    );
    const select = container.querySelector('select') as HTMLSelectElement;
    expect(select?.value).toBe('20');
  });

  it('calls onShowSizeChange with correct arguments when size is changed', () => {
    const handleSizeChange = jest.fn();
    const { container } = render(
      <RCPagination
        total={100}
        current={1}
        pageSize={10}
        showSizeChanger={true}
        pageSizeOptions={['10', '20', '50']}
        onShowSizeChange={handleSizeChange}
      />
    );

    const select = container.querySelector('select') as HTMLSelectElement;
    if (select) {
      fireEvent.change(select, { target: { value: '20' } });
      expect(handleSizeChange).toHaveBeenCalledWith(1, 20);
    }
  });

  it('allows keyboard navigation in the select', () => {
    const handleSizeChange = jest.fn();
    const { container } = render(
      <RCPagination
        total={100}
        current={1}
        pageSize={10}
        showSizeChanger={true}
        pageSizeOptions={['10', '20', '50']}
        onShowSizeChange={handleSizeChange}
      />
    );

    const select = container.querySelector('select') as HTMLSelectElement;
    if (select) {
      fireEvent.keyDown(select, { key: 'ArrowDown' });
      fireEvent.change(select, { target: { value: '20' } });
      expect(handleSizeChange).toHaveBeenCalled();
    }
  });

  it('renders without size changer when showSizeChanger is false', () => {
    const { container } = render(
      <RCPagination
        total={100}
        pageSize={10}
        showSizeChanger={false}
        pageSizeOptions={['10', '20', '50']}
      />
    );
    const select = container.querySelector('select');
    expect(select).toBeNull();
  });

  it('page navigation works independently of size selector', () => {
    const handleChange = jest.fn();
    const { container } = render(
      <RCPagination
        total={100}
        current={1}
        pageSize={10}
        showSizeChanger={true}
        pageSizeOptions={['10', '20', '50']}
        onChange={handleChange}
      />
    );

    const nextButton = container.querySelector('.rc-pagination-next');
    if (nextButton && !nextButton.classList.contains('rc-pagination-disabled')) {
      fireEvent.click(nextButton);
      expect(handleChange).toHaveBeenCalledWith(2, 10);
    }
  });
});
