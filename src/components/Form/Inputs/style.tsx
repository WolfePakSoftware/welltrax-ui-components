import { Classes, FormGroup, Intent } from '@blueprintjs/core';
import { DateInput } from '@blueprintjs/datetime';
import { PropsWithChildren } from 'react';
import MaskedInput from 'react-text-mask';
import styled from 'styled-components';
import { NoFocusMenu } from '../../SelectionList/style';
import { ILayer } from './ILayer';

export interface IStyledFieldProps {
  inline?: boolean;
  layer: any;
  fill?: boolean;
  checkBoxAtLeft?: boolean;
  noLabel?: boolean;
  fixedInputWidthPx?: number;
  margin?: string;
  fixedPadding?: number;
  heightArea?: number | undefined;
}

interface IIconStyle {
  backgroundColor?: string;
}

export const layerInPercent = (layer: ILayer): any => {
  return {
    containerWidth: layer.containerWidth
      ? (layer.containerWidth / 12) * 100
      : undefined,
    inputWidth: layer.inputWidth ? (layer.inputWidth / 12) * 100 : undefined,
    labelWidth: layer.labelWidth ? (layer.labelWidth / 12) * 100 : undefined
  };
};

// Blueprint 3 FormGroup ignored `fill`; Blueprint 6 turns it into width: 100%, so keep it for the styles only.
export const StyledFormGroup = styled<PropsWithChildren<any>>(
  FormGroup
).withConfig({ shouldForwardProp: prop => prop !== 'fill' })`
  margin: ${(props: IStyledFieldProps) =>
    props.margin ? `${props.margin} !important` : '0 0 15px'};
  ${(props: IStyledFieldProps) => {
    const { layer, noLabel, checkBoxAtLeft, inline, fill } = props;
    let layerPercent: any = {};
    let inputOrientation = 'flex-start';
    let containerWidth = undefined;
    let labelWidth = 0;
    let labelOrientation = undefined;
    let inputWidth = undefined;
    if (layer) {
      layerPercent = layer ? layerInPercent(layer) : undefined;
      inputOrientation =
        layer.inputOrientation === 'center'
          ? 'center'
          : layer.inputOrientation === 'end'
          ? 'flex-end'
          : 'flex-start';
      labelOrientation = layer.labelOrientation;
      if (layerPercent) {
        containerWidth = layerPercent.containerWidth;
        labelWidth = layerPercent.labelWidth;
        inputWidth = layerPercent.inputWidth;
      }
    }
    return `
        & .${Classes.FORM_CONTENT} {
            display: flex;
            flex-direction:${
              inline
                ? `row${checkBoxAtLeft ? `-reverse` : ''};
            align-content: center;`
                : 'column'
            };
            ${
              containerWidth
                ? `width: ${containerWidth}%!important;`
                : 'width: 100%!important;'
            }
            & label.field-label {
                padding-right: 5px;
                line-height: 30px;
                    ${labelWidth ? `width: ${labelWidth}%!important;` : ''}
                    ${
                      labelOrientation ? `text-align: ${labelOrientation}` : ''
                    }    
            }
            & .gsi-form-field-container {
                ${!noLabel && inline ? `padding-left: 5px!important;` : ''}
                width: ${
                  inputWidth
                    ? `${inputWidth}%`
                    : inputOrientation === 'flex-end'
                    ? `calc(${100 - labelWidth}% - 38px)`
                    : `${100 - labelWidth}%`
                }!important;
                display: flex;
                align-items:${inputOrientation};
                flex-direction: column;
                & .gsi-input-and-error-container {
                  display: flex;
                  flex-direction: column;
                ${
                  fill
                    ? `width: ${100}%;
                & .${Classes.POPOVER_TARGET} {
                  width: 100%;
                }
                `
                    : `max-width: 200px;`
                };
                & .gsi-error-span {
                    padding-top: 1px;
                    font-size: 12px;
                    color: var(--ui-error-text);
                    text-align: start;
                  }
            }
        }          
`;
  }}
`;
export const StyledInput = styled<PropsWithChildren<any>>(StyledFormGroup)`
  .gsi-input-and-error-container {
    & span.tipLabel {
      background: var(--ui-label-background);
      margin-bottom: -7px;
      z-index: 1;
      width: fit-content;
      font-weight: 400;
      font-size: 12px;
      padding: 0 2px;
    }
    & .${Classes.INPUT_GROUP} {
      width: 100%;
      & input {
        width: 100%;
      }
    }
  }
`;

export const StyledSelect = styled(StyledFormGroup)`
  .gsi-input-and-error-container {
    & .${Classes.INPUT_GROUP} {
      width: 100%;
      & select {
        width: 100%;
      }
    }
  }
`;

export const StyledNumericInput = styled<PropsWithChildren<any>>(
  StyledFormGroup
)`
  .gsi-input-and-error-container {
    & span.tipLabel {
      background: var(--ui-label-background);
      margin-bottom: -7px;
      z-index: 1;
      width: fit-content;
      font-weight: 400;
      font-size: 12px;
      padding: 0 2px;
    }
    & .${Classes.CONTROL_GROUP}.${Classes.NUMERIC_INPUT} {
      width: 100%;
      & .${Classes.INPUT_GROUP} {
        width: 100% !important;
      }
    }
  }
`;

export const StyledDatePicker = styled<PropsWithChildren<any>>(StyledFormGroup)`
  .gsi-input-and-error-container {
    & span.tipLabel {
      background: var(--ui-label-background);
      margin-bottom: -7px;
      z-index: 1;
      width: fit-content;
      font-weight: 400;
      font-size: 12px;
      padding: 0 2px;
    }
  }
`;

export const StyledCheckBoxInput = styled<PropsWithChildren<any>>(
  StyledFormGroup
)`
  label.field-label {
    padding-left: ${(props: IStyledFieldProps) =>
      props.checkBoxAtLeft &&
      props.layer &&
      (props.layer.labelOrientation === 'start' ||
        !props.layer.labelOrientation)
        ? 12
        : 0}px!important;
  }
  .gsi-form-field-container {
    & .gsi-input-and-error-container {
      & .${Classes.CONTROL}.${Classes.CHECKBOX},
      .${Classes.INLINE}.${Classes.ALIGN_RIGHT} {
        ${(props: IStyledFieldProps) =>
          props.checkBoxAtLeft ? '' : `padding: 0!important;`}
        width: 0 !important
        text-align: left
        margin-right: 0 !important
        ${(props: IStyledFieldProps) => {
          const inputOrientation =
            props.layer && props.layer.inputOrientation === 'center'
              ? 'center'
              : props.layer && props.layer.inputOrientation === 'end'
              ? 'flex-end'
              : 'flex-start';
          return `align-self: ${inputOrientation};`;
        }}
        & span.${Classes.CONTROL_INDICATOR} {
          margin-left: ${(props: IStyledFieldProps) =>
            props.checkBoxAtLeft &&
            props.layer &&
            props.layer.inputOrientation === 'end'
              ? props.fixedPadding || 5
              : 0}px !important;
          float: left;
        }
      }
    }
  }
`;

export const StyledTagsInput = styled<PropsWithChildren<any>>(StyledFormGroup)`
  .gsi-input-and-error-container {
    & .${Classes.INPUT}.${Classes.TAG_INPUT} {
      width: 100%;
    }
  }
`;

export const StyledDateRange = styled<PropsWithChildren<any>>(StyledFormGroup)`
  .gsi-input-and-error-container {
    & span.tipLabel {
      background: var(--ui-label-background);
      margin-bottom: -7px;
      z-index: 1;
      width: fit-content;
      font-weight: 400;
      font-size: 12px;
      padding: 0 2px;
    }
  }
  .${Classes.INPUT_GROUP} {
    width: 50%;
  }
`;

export const StyledTextArea = styled<PropsWithChildren<any>>(StyledFormGroup)`
  .gsi-input-and-error-container {
    & textarea {
      resize: vertical;
      width: 100%;
      ${(props: IStyledFieldProps) =>
        props.heightArea && `height: ${props.heightArea}px`}
    }
  }
`;

export const StyledSlider = styled<PropsWithChildren<any>>(StyledFormGroup)`
  .gsi-input-and-error-container {
    padding-left: 9px !important;
    ${(props: IStyledFieldProps) =>
      props.fill
        ? `width: calc(100% - 21px)!important;`
        : `max-width: 200px!important;`}
    & .${Classes.SLIDER} {
      width: 100%;
    }
  }
`;

export const StyledPopOverWrapper = styled<PropsWithChildren<any>>(
  StyledFormGroup
)`
  .gsi-input-and-error-container {
    ${(props: IStyledFieldProps) =>
      props.fill ? `width: 100%!important;` : `max-width: 200px!important;`};
    & span.tipLabel {
      margin-bottom: -7px;
      z-index: 1;
      width: fit-content;
      font-weight: 400;
      font-size: 12px;
      padding: 0 2px;
    }
    & .${Classes.POPOVER_TARGET} {
      width: 100%;
      // Blueprint 6 drops the div Blueprint 3 put inside the target, so match both.
      &,
      div {
        & > button:not(.crossButton) {
          width: ${(props: IStyledFieldProps) =>
            props.fixedInputWidthPx ? `${props.fixedInputWidthPx}px` : `100%`};
          display: flex;
          justify-content: space-between;
          &:focus {
            outline: var(--ui-focus-outline) auto 2px;
            outline-offset: 2px;
          }
          & span.${Classes.BUTTON_TEXT} {
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
          }
        }
      }
      div {
        & > .gsi-input-select > input {
          width: ${(props: IStyledFieldProps) =>
            props.fixedInputWidthPx ? `${props.fixedInputWidthPx}px` : `100%`};
        }
        & > .gsi-selection-info {
          ${(props: IStyledFieldProps) =>
            props.fixedInputWidthPx &&
            props.fixedInputWidthPx < 150 &&
            'display: none'}
        }
      }
    }
  }
`;

export const StyledRadioButton = styled<PropsWithChildren<any>>(
  StyledFormGroup
)`
  & .${Classes.FORM_CONTENT} {
    & label.field-label {
      & .gsi-form-field-container {
        & div {
          display: flex;
          position: relative;
          top: -5px;
          ${(props: IStyledFieldProps) => {
            const inputOrientation =
              props.layer && props.layer.inputOrientation === 'center'
                ? 'center'
                : props.layer.inputOrientation === 'end'
                ? 'flex-end'
                : 'flex-start';
            return `justify-content: ${inputOrientation};`;
          }}
          & .${Classes.CONTROL}.${Classes.RADIO}.${Classes.INLINE} {
            padding: 0 26px !important;
            width: auto !important;
            margin-right: 10px !important;
            line-height: 27px;
            .${Classes.CONTROL_INDICATOR} {
              margin-left: -26px;
              margin-top: 0;
            }
          }
        }
        ,
        & .${Classes.CONTROL}.${Classes.INLINE} {
          margin-right: 10px !important;
        }
      }
    }
  }
`;

export const IconDate = styled('div')`
  display: flex;
  background-color: ${(props: IIconStyle) =>
    props.backgroundColor
      ? props.backgroundColor
      : 'var(--ui-muted-neutral-medium)'};
  width: 30px;
  height: 30px;
  justify-content: center;
  align-items: center;
  border: 1px solid var(--ui-input-border-strong);
  border-radius: 0 3px 3px 0;
  position: absolute;
  right: 0;
`;

export const DateInputContainer = styled<PropsWithChildren<any>>(DateInput)`
  .rdp-day_today {
    background: var(--ui-calendar-today);
  }
  .rdp-day:hover {
    background: var(--ui-option-hover) !important;
    color: var(--ui-foreground-on-card) !important;
  }
  .rdp-button[disabled],
  .rdp-button[disabled]:hover {
    background: transparent !important;
    cursor: no-drop !important;
    color: var(--ui-text-disabled-light) !important;
  }
  .rdp-day {
    margin: 1px !important;
  }
  @-moz-document url-prefix() {
    & .${Classes.HTML_SELECT}.${Classes.MINIMAL} select {
      font-size: 12px;
    }
  }
`;

interface IMaskedInput {
  intent: Intent;
  disabled?: boolean;
}

export const StyledMaskInput = styled(MaskedInput)`
  outline: none;
  border: none;
  border-radius: 3px;
  ${(props: IMaskedInput) =>
    props.intent && props.intent !== Intent.DANGER
      ? 'box-shadow: 0 0 0 0 transparent, 0 0 0 0 transparent, inset 0 0 0 1px var(--ui-input-ring), inset 0 1px 1px var(--ui-shadow);'
      : 'box-shadow: 0 0 0 0 transparent, 0 0 0 0 transparent, inset 0 0 0 1px var(--ui-error-ring), inset 0 0 0 1px var(--ui-input-ring), inset 0 1px 1px var(--ui-shadow);'}
  background: ${(props: IMaskedInput) =>
    props.disabled ? 'var(--ui-fill-disabled)' : 'var(--ui-active-foreground)'};
  box-shadow: ${(props: IMaskedInput) => props.disabled && 'none'};
  cursor: ${(props: IMaskedInput) => props.disabled && 'not-allowed'};
  height: 30px;
  padding: 0 10px;
  vertical-align: middle;
  line-height: 30px;
  color: var(--ui-foreground-on-card);
  font-size: 14px;
  font-weight: 400;
  transition: box-shadow 100ms cubic-bezier(0.4, 1, 0.75, 0.9);
  &:focus {
    box-shadow: 0 0 0 1px var(--ui-focus-ring), 0 0 0 3px var(--ui-focus-glow),
      inset 0 1px 1px var(--ui-shadow);
  }
`;

export const StyledMenuNoMarginDivider = styled(NoFocusMenu)`
  max-width: 350px !important;
  & .dividerNoMargin {
    margin: 0;
  }
`;
