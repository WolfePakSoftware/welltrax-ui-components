import { PaginationProps } from 'rc-pagination';

export interface IPagination extends PaginationProps {
  buttonColor?: string;
  position?: 'start' | 'center' | 'end';
  local?: string;
  /** Accessible name of the page size picker, read before its value; pass a translation for other languages. */
  pageSizeLabel?: string;
  disabled?: boolean;
}
