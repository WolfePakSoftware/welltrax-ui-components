import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import { VTabsPanel } from './TabsPanel';
import { ITabsPanelTypes } from './types';

it('renders without crashing', () => {
  const tabList: ITabsPanelTypes[] = [
    {
      icon: { intent: 'primary', icon: 'home', iconSize: 16 },
      content: <p>Hello</p>,
      key: '1'
    },
    {
      label: 'Hogar',
      key: '2',
      dataBadge: 3,
      content: <span>World </span>
    },
    {
      icon: { intent: 'primary', icon: 'home', iconSize: 16 },
      label: 'deliveries actives for now',
      key: '3',
      dataBadge: 12,
      content: <h3>it's me</h3>
    }
  ];
  const { container } = render(
    <VTabsPanel
      backgroundColor={'antiquewhite'}
      size={'small'}
      padding={'10px 25px'}
      tabList={tabList}
      activeBorderColor={'red'}
      active={'3'}
      handleChange={() => {}}
    />
  );
  expect(container).toBeInTheDocument();
});

it('render correctly VTable with sortable props', () => {
  const tabList: ITabsPanelTypes[] = [
    {
      icon: { intent: 'primary', icon: 'home', iconSize: 16 },
      content: <p>Hello</p>,
      key: '1'
    },
    {
      label: 'Hogar',
      key: '2',
      dataBadge: 3,
      content: <span>World </span>
    },
    {
      icon: { intent: 'primary', icon: 'home', iconSize: 16 },
      label: 'deliveries actives for now',
      key: '3',
      dataBadge: 12,
      content: <h3>it's me</h3>
    }
  ];
  const { container } = render(
    <VTabsPanel
      backgroundColor={'antiquewhite'}
      size={'small'}
      padding={'10px 25px'}
      tabList={tabList}
      activeBorderColor={'red'}
      active={'3'}
      handleChange={() => {}}
    />
  );
  expect(container).toBeInTheDocument();
});

describe('with mountAllTabs', () => {
  const tabList: ITabsPanelTypes[] = [
    { label: 'Tab 1', key: '1', content: <input data-testid="tab-1-input" /> },
    {
      label: 'Tab 2',
      key: '2',
      content: <div data-testid="tab-2-content">Content 2</div>
    },
    {
      label: 'Tab 3',
      key: '3',
      content: <div data-testid="tab-3-content">Content 3</div>
    }
  ];
  const panel = (active: string) => (
    <VTabsPanel
      tabList={tabList}
      active={active}
      mountAllTabs={true}
      handleChange={() => {}}
    />
  );

  it('mounts every tab and shows only the active one', () => {
    const { getByTestId } = render(panel('2'));
    const wrapperOf = (testId: string) =>
      getByTestId(testId).parentElement as HTMLElement;

    expect(wrapperOf('tab-1-input').style.display).toBe('none');
    expect(wrapperOf('tab-2-content').style.display).toBe('block');
    expect(wrapperOf('tab-3-content').style.display).toBe('none');
  });

  it('keeps what was typed in a tab after switching away and back', () => {
    const { getByTestId, rerender } = render(panel('1'));
    const wrapperOf = (testId: string) =>
      getByTestId(testId).parentElement as HTMLElement;
    fireEvent.change(getByTestId('tab-1-input'), {
      target: { value: 'typed' }
    });

    rerender(panel('2'));
    expect(wrapperOf('tab-2-content').style.display).toBe('block');
    rerender(panel('1'));

    expect((getByTestId('tab-1-input') as HTMLInputElement).value).toBe(
      'typed'
    );
    expect(wrapperOf('tab-1-input').style.display).toBe('block');
  });
});
