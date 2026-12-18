import { Icon, Popover } from '@blueprintjs/core';
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { IPagination } from './types';
import { PageSizeList, PageSizePopoverStyle, PaginationStyled } from './styles';

interface PageSizeOption {
  label: string;
  value: string;
}

let pickerCount = 0;

// rc-pagination renders the picker itself, so its name comes through context.
const PageSizeLabel = createContext('Page size');

// The page size picker rc-pagination renders through selectComponentClass: a combobox button and a listbox, as rc-select gave before Blueprint 6.
const PageSizeSelect = (props: any) => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(0);
  const button = useRef<HTMLButtonElement>(null);
  const id = useRef(`gsi-page-size-${++pickerCount}`).current;
  const label = useContext(PageSizeLabel);

  const options: PageSizeOption[] = (React.Children.map(props.children, (child: any) =>
    child?.props ? { label: child.props.children, value: String(child.props.value) } : null
  ) || []).filter(Boolean);
  const selected = Math.max(0, options.findIndex(o => o.value === String(props.value)));

  const open = () => {
    if (props.disabled) return;
    setActive(selected);
    setIsOpen(true);
  };
  const close = () => {
    setIsOpen(false);
    button.current?.focus();
  };
  const choose = (index: number) => {
    props.onChange?.(options[index].value);
    close();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = (delta: number) => setActive(i => Math.min(options.length - 1, Math.max(0, i + delta)));
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        event.preventDefault();
        if (!isOpen) open();
        else step(event.key === 'ArrowDown' ? 1 : -1);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (isOpen) choose(active);
        else open();
        break;
      case 'Escape':
        if (isOpen) {
          event.preventDefault();
          event.stopPropagation();
          close();
        }
        break;
      case 'Tab':
        if (isOpen) setIsOpen(false);
        break;
    }
  };

  return (
    <span className={props.className}>
      <PageSizePopoverStyle />
      <span id={`${id}-label`} className="gsi-page-size-label">
        {label}
      </span>
      <Popover
        isOpen={isOpen}
        onInteraction={next => (next ? open() : setIsOpen(false))}
        placement="bottom-start"
        minimal
        matchTargetWidth
        popoverClassName="gsi-page-size-popover"
        // rc-select opened its list 4px from the field and 1px wider on the left, over the field's border
        modifiers={{ offset: { enabled: true, options: { offset: [-1, 4] } } }}
        autoFocus={false}
        enforceFocus={false}
        disabled={props.disabled}
        // The button is the combobox; Popover's own target props (aria-haspopup menu) are left out on purpose
        renderTarget={({ ref, className, onClick }) => (
          <button
            ref={element => {
              (button as React.MutableRefObject<HTMLButtonElement | null>).current = element;
              if (typeof ref === 'function') ref(element);
              else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = element;
            }}
            id={`${id}-button`}
            type="button"
            className={`${className ?? ''} gsi-page-size-button`}
            role="combobox"
            aria-labelledby={`${id}-label ${id}-value`}
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            aria-controls={`${id}-list`}
            aria-activedescendant={isOpen ? `${id}-option-${active}` : undefined}
            disabled={props.disabled}
            onClick={onClick}
            onKeyDown={onKeyDown}
          >
            <span id={`${id}-value`}>{options[selected]?.label}</span>
            <Icon icon="caret-down" aria-hidden />
          </button>
        )}
        content={
          <PageSizeList id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`}>
            {options.map((option, index) => (
              <li
                key={option.value}
                id={`${id}-option-${index}`}
                role="option"
                aria-selected={index === selected}
                className={index === active ? 'gsi-page-size-active' : undefined}
                onMouseEnter={() => setActive(index)}
                onMouseDown={event => event.preventDefault()}
                onClick={() => choose(index)}
              >
                {option.label}
              </li>
            ))}
          </PageSizeList>
        }
      />
    </span>
  );
};

PageSizeSelect.Option = (_: any) => null;

export const RCPagination = ({ pageSizeLabel = 'Page size', ...props }: IPagination) => {
  const [local, setLocal] = useState({});

  useEffect(() => {
    // A require keeps the path visible to the app's bundler; TypeScript 5 moves an import() path into a variable.
    setLocal(require(`rc-pagination/lib/locale/${props.local || 'en_US'}`));
  }, []);

  return (
    <PageSizeLabel.Provider value={pageSizeLabel}>
      <PaginationStyled
        disabled={props.disabled}
        showSizeChanger={props.total === 0 ? false : props.showSizeChanger}
        selectComponentClass={PageSizeSelect as any}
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
    </PageSizeLabel.Provider>
  );
};
