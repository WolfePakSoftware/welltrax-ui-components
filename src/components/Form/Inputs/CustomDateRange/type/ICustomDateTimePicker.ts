import {
  DateRange,
  DateRangeShortcut,
  TimePrecision
} from '@blueprintjs/datetime';
import { PopoverProps } from '@blueprintjs/core';
import { IFieldProps } from '../../IFieldProps';
import { IDateType } from './ITypes';
import { DayPickerProps } from 'react-day-picker';

export interface ICustomDateTimePicker extends IFieldProps {
  dateType: IDateType;
  fill?: boolean;
  format?: string;
  tipLabel?: string;
  maxTime?: Date;
  minTime?: Date;
  onChange?: (date: DateRange) => void;
  onShortcutChange?: (shortcut: DateRangeShortcut, index: number) => void;
  shortcuts?: boolean | DateRangeShortcut[];
  selectedShortcutIndex?: number;
  startTimeProps?: ITimeProps;
  endTimeProps?: ITimeProps;
  useAmPm?: boolean;
  precision?: TimePrecision;
  dayPickerProps?: DayPickerProps;
  popoverProps?: PopoverProps;
  allowSingleDayRange?: boolean;
  upperCaseFormat?: boolean;
  subLabels?: ITipLabel;
}

export interface ITimeProps {
  initValue?: Date;
  useAmPm?: boolean;
  precision?: TimePrecision;
}

export interface ITipLabel {
  start: string;
  end: string;
}
