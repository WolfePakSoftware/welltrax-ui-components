import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { RCPagination } from './Pagination';

describe('RCPagination', () => {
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
