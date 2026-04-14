export enum CourseStatus {
  OPEN = 'Đang mở',
  ENDED = 'Đã kết thúc',
  PAUSED = 'Tạm dừng',
}

export interface Course {
  id: string;
  name: string;
  instructor: string;
  studentCount: number;
  description: string;
  status: CourseStatus;
}

export const INSTRUCTORS = ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Văn D'];

export const initialCourses: Course[] = [
  {
    id: 'C001',
    name: 'Lập trình Web Frontend với ReactJS',
    instructor: 'Nguyễn Văn A',
    studentCount: 150,
    description: '<p>Khóa học chuyên sâu về ReactJS, Hooks, Redux.</p>',
    status: CourseStatus.OPEN,
  },
  {
    id: 'C002',
    name: 'Cơ sở dữ liệu nâng cao',
    instructor: 'Trần Thị B',
    studentCount: 0,
    description: '<p>Học về tối ưu hóa truy vấn SQL, Index, Transaction.</p>',
    status: CourseStatus.PAUSED,
  },
  {
    id: 'C003',
    name: 'Trí tuệ nhân tạo (AI)',
    instructor: 'Lê Văn C',
    studentCount: 300,
    description: '<p>Nhập môn Machine Learning và Deep Learning.</p>',
    status: CourseStatus.ENDED,
  },
];
