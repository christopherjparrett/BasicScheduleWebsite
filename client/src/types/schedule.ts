export interface ScheduleEntry {
  id: number;
  title: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  location: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ScheduleFormData {
  title: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  location: string;
  description: string;
}

export const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday'
] as const;

