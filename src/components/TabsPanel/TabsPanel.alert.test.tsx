/**
 * @jest-environment jsdom-fourteen
 */
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { VTabsPanel } from './TabsPanel';
import { ITabsPanelTypes } from './types';

const tabList: ITabsPanelTypes[] = [
  { label: 'First', key: '1', content: <p>first</p> },
  { label: 'Second', key: '2', content: <p>second</p> }
];

it('focuses the confirm button when the leave-tab alert opens, so Enter confirms', async () => {
  const handleChange = jest.fn();
  render(<VTabsPanel tabList={tabList} active={'1'} handleChange={handleChange} beforeChangeTabValidation />);

  fireEvent.click(screen.getByText('Second'));

  const ok = await screen.findByRole('button', { name: 'Ok' });
  await waitFor(() => expect(ok).toHaveFocus());
});
