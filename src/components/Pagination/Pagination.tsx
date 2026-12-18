import { Button, Icon, MenuItem } from '@blueprintjs/core';
import { Select } from '@blueprintjs/select';
import React, { useEffect, useState } from 'react';
import { IPagination } from './types';
import { PaginationStyled } from './styles';

interface PageSizeOption {
  label: string;
  value: string;
}

const PageSizeSelect = Select.ofType<PageSizeOption>();

const StyledPageSizeSelect = (props: any) => {
  const options: PageSizeOption[] = React.Children.map(props.children, (child: any) => {
    if (child && child.props) {
      return {
        label: child.props.children,
        value: child.props.value,
      };
    }
    return null;
  }).filter(Boolean);

  const selectedOption = options.find(opt => opt.value === props.value) || options[0];

  const handleSelect = (item: PageSizeOption) => {
    if (props.onChange) {
      props.onChange(item.value);
    }
  };

  return (
    <PageSizeSelect
      items={options}
      activeItem={selectedOption}
      onItemSelect={handleSelect}
      filterable={false}
      disabled={props.disabled}
      className={props.className}
      itemRenderer={(item, { handleClick, handleFocus, modifiers }) => (
        <MenuItem
          key={item.value}
          text={item.label}
          onClick={handleClick}
          onFocus={handleFocus}
          active={modifiers.active}
          roleStructure="listoption"
          selected={item.value === selectedOption.value}
        />
      )}
      popoverProps={{
        placement: 'bottom-start',
        matchTargetWidth: true,
        minimal: true,
      }}
    >
      <Button
        disabled={props.disabled}
        text={selectedOption.label}
        aria-label="Page size"
        rightIcon={<span className="page-size-caret">▾</span>}
      />
    </PageSizeSelect>
  );
};

StyledPageSizeSelect.Option = ({ children, value }: any) => null;

export const RCPagination = (props: IPagination) => {
  const [local, setLocal] = useState({});

  useEffect(() => {
    // A require keeps the path visible to the app's bundler; TypeScript 5 moves an import() path into a variable.
    setLocal(require(`rc-pagination/lib/locale/${props.local || 'en_US'}`));
  }, []);

  return (
    <PaginationStyled
      disabled={props.disabled}
      showSizeChanger={props.total === 0 ? false : props.showSizeChanger}
      selectComponentClass={StyledPageSizeSelect as any}
      locale={local}
      {...props}
      nextIcon={
        props.nextIcon || (
          <Icon
            icon={'chevron-right'}
            className={'gsi-pagination-navigation-icon'}
          />
        )
      }
      prevIcon={
        props.prevIcon || (
          <Icon
            icon={'chevron-left'}
            className={'gsi-pagination-navigation-icon'}
          />
        )
      }
      jumpNextIcon={
        props.jumpNextIcon || (
          <Icon
            icon={'double-chevron-right'}
            className={'gsi-pagination-navigation-jump-icon'}
          />
        )
      }
      jumpPrevIcon={
        props.jumpPrevIcon || (
          <Icon
            icon={'double-chevron-left'}
            className={'gsi-pagination-navigation-jump-icon'}
          />
        )
      }
    />
  );
};
