// Global declaration file for third-party modules

// Declare react-datepicker module to avoid type errors
declare module 'react-datepicker' {
  import { FC, ReactNode } from 'react';
  
  export interface DatePickerProps {
    selected: Date | null;
    onChange: (date: Date | null, event?: React.SyntheticEvent<any>) => void;
    selectsStart?: boolean;
    selectsEnd?: boolean;
    startDate?: Date | null;
    endDate?: Date | null;
    minDate?: Date | null;
    placeholderText?: string;
    className?: string;
    [key: string]: any; // Allow any other props
  }
  
  const DatePicker: FC<DatePickerProps>;
  
  export default DatePicker;
} 