import React from 'react';
import { render } from '@testing-library/react';
import { VPagination } from './Paginator';
import { UIRoles } from '../theme/roles';

describe('VPagination border', () => {
  it('draws its box border with the pagination border role', () => {
    const { container } = render(
      <VPagination
        totalRecords={50}
        pageLimit={10}
        hideItemsByPage
        hideInfoLabels
        onPageChanged={jest.fn()}
      />
    );
    expect(container.firstChild).toHaveStyle({
      border: 'solid 1px var(--ui-pagination-border)'
    });
  });

  it("keeps beta's whitesmoke for the pagination border role", () => {
    render(<UIRoles />);
    const css = Array.from(document.querySelectorAll('style'))
      .map(style => style.textContent)
      .join('');
    expect(css.replace(/\s/g, '')).toContain('--ui-pagination-border:#f5f5f5;');
  });
});
