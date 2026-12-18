import Pagination from 'rc-pagination';
import { PropsWithChildren } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import 'rc-pagination/assets/index.css';
import { IPagination } from './types';

function getPosition(position: 'start' | 'center' | 'end') {
  return position !== 'center' ? `flex-${position}` : position;
}
const buttonColor = (props: IPagination) =>
  props.buttonColor || 'var(--ui-pagination-active)';
export const PaginationStyled = styled<PropsWithChildren<any>>(Pagination)`
  display: flex;
  justify-content: ${(props: IPagination) =>
    getPosition(props.position || 'center')};
  align-items: center;
  margin: 0;

  .rc-pagination-prev,
  .rc-pagination-next {
    font-size: 14px;
    & span.gsi-pagination-navigation-icon {
      color: var(--ui-pagination-text);
    }
  }

  .rc-pagination-disabled span.gsi-pagination-navigation-icon {
    color: var(--ui-text-disabled-medium);
  }

  .rc-pagination-jump-prev,
  .rc-pagination-jump-next {
    & span.gsi-pagination-navigation-jump-icon {
      color: ${buttonColor};
      vertical-align: middle;
    }
    &:not(:hover) {
      & span.gsi-pagination-navigation-jump-icon {
        display: none;
      }
    }
  }

  .rc-pagination-item:hover,
  .rc-pagination-item-active,
  .rc-pagination-options-quick-jumper input:hover,
  .rc-pagination-options-quick-jumper button:hover,
  .rc-pagination-options-quick-jumper button:active,
  .rc-pagination-options-quick-jumper button:focus,
  .rc-pagination-simple .rc-pagination-simple-pager input:hover,
  .rc-pagination-simple .rc-pagination-simple-pager button:hover,
  .rc-pagination-simple .rc-pagination-simple-pager button:active,
  .rc-pagination-simple .rc-pagination-simple-pager button:focus {
    border-color: ${buttonColor};
  }

  .rc-pagination-item-active {
    background-color: ${(props: IPagination) =>
      props.buttonColor || 'var(--ui-pagination-active)'};
  }

  .rc-pagination-item:hover a,
  .rc-pagination-jump-prev:hover:after,
  .rc-pagination-jump-next:hover:after,
  .rc-pagination-jump-prev-custom-icon:hover .custom-icon-jump-prev,
  .rc-pagination-jump-next-custom-icon:hover .custom-icon-jump-prev,
  .rc-pagination-jump-prev-custom-icon:hover .custom-icon-jump-next,
  .rc-pagination-jump-next-custom-icon:hover .custom-icon-jump-next,
  .rc-pagination-options-quick-jumper button:hover,
  .rc-pagination-options-quick-jumper button:active,
  .rc-pagination-options-quick-jumper button:focus,
  .rc-pagination-simple .rc-pagination-simple-pager button:hover,
  .rc-pagination-simple .rc-pagination-simple-pager button:active,
  .rc-pagination-simple .rc-pagination-simple-pager button:focus {
    color: ${buttonColor};
  }

  .rc-pagination-item-active:hover a {
    color: var(--ui-active-foreground);
  }

  .rc-pagination-item,
  .rc-pagination-prev,
  .rc-pagination-next,
  .rc-pagination-jump-prev,
  .rc-pagination-jump-next,
  .rc-pagination-options-quick-jumper input,
  .rc-pagination-options-quick-jumper button,
  .rc-pagination-simple .rc-pagination-simple-pager input,
  .rc-pagination-simple .rc-pagination-simple-pager button,
  select {
    border-radius: 4px;
  }

  select {
    height: 28px;
    padding: 0 20px 0 8px;
    font-size: 12px;
    font-family: 'Museo Sans 300', sans-serif;
    font-weight: 400;
    /* The footer's own text color; today's lighter gray read as disabled. */
    color: inherit;
    /* White as on Blueprint 3; Blueprint 6 gives native selects a light gray. */
    background-color: var(--color-card);
    border-radius: 4px;
  }

  select:hover {
    border-color: ${buttonColor};
  }

  select:focus {
    border-color: ${buttonColor};
  }

  /* The page size picker keeps the look rc-select gave it before Blueprint 6 */
  .gsi-page-size-label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }

  .gsi-page-size-button {
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    box-sizing: border-box;
    min-width: 100px;
    height: 28px;
    margin: 0;
    /* rc-select drew the value 11px in (10px plus its 1px border) and the caret 8px from the right edge */
    padding: 0 3px 0 10px;
    font-size: 12px;
    font-family: 'Museo Sans 300', sans-serif;
    font-weight: 400;
    color: var(--ui-page-size-text);
    background-color: var(--color-card);
    border: 1px solid var(--ui-page-size-border);
    border-radius: 4px;
    cursor: pointer;
    text-align: left;

    & .bp6-icon {
      color: var(--color-muted-foreground);
    }

    &:hover:not(:disabled),
    &:focus,
    &[aria-expanded='true'] {
      border-color: ${buttonColor};
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }
`;

/* The open list renders in a portal, so it carries its own styles */
export const PageSizeList = styled.ul`
  min-width: 100px;
  margin: 0;
  padding: 0;
  list-style: none;
  background-color: var(--color-card);
  border: 1px solid var(--ui-page-size-list-border);
  border-radius: 4px;
  box-shadow: 0 0 4px var(--ui-page-size-list-border);
  font-family: 'Museo Sans 300', sans-serif;
  font-size: 12px;

  & li {
    padding: 7px 10px;
    color: var(--ui-page-size-text);
    text-align: center;
    line-height: 14px;
    cursor: pointer;
    white-space: nowrap;
  }

  & li.gsi-page-size-active {
    background-color: var(--ui-pagination-active);
    color: var(--ui-active-foreground);
  }
`;

/* rc-select's list had only its own light shadow, not Blueprint's popover elevation */
export const PageSizePopoverStyle = createGlobalStyle`
  .gsi-page-size-popover.bp6-popover {
    box-shadow: none;
  }
`;
