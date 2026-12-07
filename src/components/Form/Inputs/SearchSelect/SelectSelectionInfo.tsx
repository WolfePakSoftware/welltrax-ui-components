import { Classes, MaybeElement } from '@blueprintjs/core';
import { IconName } from '@blueprintjs/icons';
import React from 'react';

import { CarretIcon, FlexDiv } from './styled';

interface IProps {
  count: number;
  deselectAllItems: () => void;
  multi: boolean;
  disabled: boolean;
  rightIcon?: IconName | MaybeElement;
  allowEmpty?: boolean;
}

// Blueprint 3 Icon returned an element icon as is; Blueprint 6 would give it the caret's tag classes.
const Caret = ({
  disabled,
  rightIcon
}: Pick<IProps, 'disabled' | 'rightIcon'>) =>
  React.isValidElement(rightIcon) ? (
    rightIcon
  ) : (
    <CarretIcon
      disabled={disabled}
      className={`${Classes.TAG}  ${Classes.MINIMAL} gsi-selection-caret`}
      icon={rightIcon ?? 'chevron-down'}
    />
  );

export const SelectSelectionInfo = (props: IProps) => {
  const getSelectionLabels = () => {
    if (props.count > 0) {
      return (
        <FlexDiv disabled={props.disabled}>
          <span
            className={`${Classes.TAG}  ${Classes.MINIMAL} gsi-selection-info`}
          >
            {`${props.count} Selected`}
            <span
              className={'gsi-selection-info gsi-selection-info-deselect'}
              children={'X'}
              onClick={() => !props.disabled && props.deselectAllItems()}
            />
          </span>
          <Caret disabled={props.disabled} rightIcon={props.rightIcon} />
        </FlexDiv>
      );
    }

    if (props?.allowEmpty && !props.multi) {
      return (
        <FlexDiv disabled={props.disabled}>
          <span
            className={`${Classes.TAG}  ${Classes.MINIMAL} gsi-selection-info`}
          >
            <span
              className={'gsi-selection-info gsi-selection-info-deselect'}
              children={'X'}
              onClick={() => !props.disabled && props.deselectAllItems()}
            />
          </span>
          <Caret disabled={props.disabled} rightIcon={props.rightIcon} />
        </FlexDiv>
      );
    }

    return props.multi ? (
      <FlexDiv disabled={props.disabled}>
        <span
          className={`${Classes.TAG}  ${Classes.MINIMAL} gsi-selection-info gsi-selection-info-no-selection`}
        >
          No Selection
        </span>
        <Caret disabled={props.disabled} rightIcon={props.rightIcon} />
      </FlexDiv>
    ) : (
      <FlexDiv disabled={props.disabled}>
        <Caret disabled={props.disabled} rightIcon={props.rightIcon} />
      </FlexDiv>
    );
  };

  return getSelectionLabels();
};
