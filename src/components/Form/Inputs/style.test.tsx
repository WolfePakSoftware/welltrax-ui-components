import React from 'react';
import { render } from '@testing-library/react';
import { Classes } from '@blueprintjs/core';
import { IconDate, StyledMaskInput, StyledPopOverWrapper } from './style';
import { styledRule } from '../../../testUtils';

describe('Form input styles', () => {
  it('fills the date icon with the muted surface by default', () => {
    const { container } = render(<IconDate />);
    expect(styledRule(container.firstChild as Element)).toContain(
      'background-color:var(--ui-muted-neutral-medium)'
    );
  });

  it('fills a disabled masked input with the disabled fill, else the card', () => {
    const { container, rerender } = render(
      <StyledMaskInput mask={[/\d/]} disabled />
    );
    expect(styledRule(container.firstChild as Element)).toContain(
      'background:var(--ui-fill-disabled)'
    );
    rerender(<StyledMaskInput mask={[/\d/]} />);
    expect(styledRule(container.firstChild as Element)).toContain(
      'background:var(--ui-active-foreground)'
    );
  });

  it('keeps fill for the field styles without making the form group full width', () => {
    const { container } = render(<StyledPopOverWrapper fill layer={{}} />);
    const group = container.firstChild as Element;
    expect(group).toHaveClass(Classes.FORM_GROUP);
    expect(group).not.toHaveClass(Classes.FILL);
    expect(styledRule(group)).toContain('width:100%!important');
  });
});
