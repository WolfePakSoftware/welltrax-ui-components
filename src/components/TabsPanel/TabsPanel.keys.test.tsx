import React from 'react';
import { render } from '@testing-library/react';
import { VTabsPanel } from './TabsPanel';
import { ITabsPanelTypes } from './types';

// Its own file: React logs a missing-key warning only once per component, so an earlier render would hide it.
it('gives each mounted tab a key, so React logs no missing-key warning', () => {
  const consoleErrorSpy = jest
    .spyOn(console, 'error')
    .mockImplementation(() => {});
  const tabList: ITabsPanelTypes[] = [
    { label: 'Tab 1', key: '1', content: <div>Content 1</div> },
    { label: 'Tab 2', key: '2', content: <div>Content 2</div> }
  ];

  render(
    <VTabsPanel
      tabList={tabList}
      active={'1'}
      mountAllTabs={true}
      handleChange={() => {}}
    />
  );

  const keyWarnings = consoleErrorSpy.mock.calls.filter(call =>
    call.some(
      arg => typeof arg === 'string' && arg.includes('unique "key" prop')
    )
  );
  consoleErrorSpy.mockRestore();
  expect(keyWarnings).toHaveLength(0);
});
