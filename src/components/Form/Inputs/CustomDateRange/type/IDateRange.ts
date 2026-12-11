import {
  DateRange,
  DateRangeShortcut,
  TimePrecision
} from '@blueprintjs/datetime';
import { Boundary, PopoverProps } from '@blueprintjs/core';
import { IStateCustomDateRange } from './IStateCustomDateRange';
import { IDateType } from './ITypes';
import { ITimeProps, ITipLabel } from './ICustomDateTimePicker';
import { DayPickerProps } from 'react-day-picker';

export interface IDateRange {
  state: IStateCustomDateRange;
  onChangeDate: (selectedDates: DateRange) => void;
  onChangeTime: (type: 'START' | 'END') => (value: Date) => void;
  onChangeDateTime: (selectedDates: DateRange) => void;
  dateType: IDateType;
  format?: string;
  maxTime?: Date;
  minTime?: Date;
  onShortcutChange?: (shortcut: DateRangeShortcut, index: number) => void;
  shortcuts?: boolean | DateRangeShortcut[];
  selectedShortcutIndex?: number;
  disabled?: boolean;
  startTimeProps?: ITimeProps;
  endTimeProps?: ITimeProps;
  onOpening?: () => void;
  onClosing?: () => void;
  useAmPm?: boolean;
  precision?: TimePrecision;
  dayPickerProps?: DayPickerProps;
  popoverProps?: PopoverProps;
  allowSingleDayRange?: boolean;
  tipLabels?: ITipLabel;
  upperCaseFormat?: boolean;
  onBlurInputs?: (input: Boundary) => (event: any) => void;
  updateOrder?: boolean;
  setUpdateOrder?: (value: boolean) => void;
}
