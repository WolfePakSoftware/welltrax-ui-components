import { Icon } from '@blueprintjs/core';
import React, { useEffect, useState } from 'react';
import { IPagination } from './types';
import { PaginationStyled } from './styles';
import Select from 'rc-select';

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
      selectComponentClass={Select as any}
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
