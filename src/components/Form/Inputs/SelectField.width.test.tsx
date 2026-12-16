/**
 * @jest-environment jsdom-fourteen
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { Classes } from '@blueprintjs/core';
import { VSelectField } from './SelectField';
import { VSelectMultiple } from './SelectMultipleField';

const options = [{ value: 1, label: 'Alpha' }];

describe.each([
  ['VSelectField', (width?: number) => <VSelectField options={options} filterable={false} fixedInputWidthPx={width} />],
  ['VSelectMultiple', (width?: number) => <VSelectMultiple options={options} fixedInputWidthPx={width} />]
])('%s button', (_, field) => {
  it('takes the fixed width and cuts long text with an ellipsis', () => {
    render(field(130));
    const button = screen.getByRole('button');
    expect(button).toHaveStyle({ width: '130px', display: 'flex' });
    // eslint-disable-next-line testing-library/no-node-access -- the button text span carries the ellipsis
    expect(button.querySelector(`span.${Classes.BUTTON_TEXT}`)).toHaveStyle({ textOverflow: 'ellipsis' });
  });

  it('fills its container without a fixed width', () => {
    render(field());
    expect(screen.getByRole('button')).toHaveStyle({ width: '100%' });
  });
});
