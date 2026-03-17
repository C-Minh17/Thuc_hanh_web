import { ScheduleEntry } from './types';

export const formatSchedule = (schedule: ScheduleEntry[]) =>
  schedule
    .map((item) => {
      const dayMap: Record<number, string> = {
        1: 'Thứ 2',
        2: 'Thứ 3',
        3: 'Thứ 4',
        4: 'Thứ 5',
        5: 'Thứ 6',
        6: 'Thứ 7',
        0: 'Chủ nhật',
      };
      const dayLabel = dayMap[item.day] || item.day;
      return `${dayLabel} ${item.start}-${item.end}`;
    })
    .join(', ');
