import React from 'react';
import { render } from '@testing-library/react';
import { IconName } from '@blueprintjs/core';
import { VTabsMenu } from './TabsMenu';
import { VTabPanel } from '../TabsPanel/TabPanel/TabPanel';
import { EmptyData } from '../SelectionList/EmptyData';

const svgWidths = (container: HTMLElement) =>
  Array.from(container.querySelectorAll('svg')).map(svg =>
    svg.getAttribute('width')
  );

// Tab icons keep their iconSize field, and a missing or null size gives Blueprint's standard 16 px.
const sizes = [20, undefined, null, 0] as number[];

it('VTabsMenu draws each tab icon at its iconSize', () => {
  const { container } = render(
    <VTabsMenu
      tabList={sizes.map((iconSize, index) => ({
        key: `${index}`,
        navbarTabId: `${index}`,
        label: `Tab ${index}`,
        icon: { iconSize, icon: 'home' as IconName }
      }))}
      handleChange={() => {}}
    />
  );

  expect(svgWidths(container)).toEqual(['20', '16', '16', '0']);
});

it('VTabPanel draws its icon at its iconSize', () => {
  const widths = sizes.map(iconSize => {
    const { container, unmount } = render(
      <VTabPanel
        id="tab"
        active={false}
        handleOnClick={() => {}}
        icon={{ iconSize, icon: 'home', intent: 'primary' }}
      />
    );
    const width = svgWidths(container);
    unmount();
    return width;
  });

  expect(widths).toEqual([['20'], ['16'], ['16'], ['0']]);
});

it('EmptyData draws its icon at the settings iconSize, 28 px by default', () => {
  const { container, rerender } = render(
    <EmptyData settings={{ iconSize: 40 }} />
  );
  expect(svgWidths(container)).toEqual(['40']);

  rerender(<EmptyData settings={undefined} />);
  expect(svgWidths(container)).toEqual(['28']);
});
