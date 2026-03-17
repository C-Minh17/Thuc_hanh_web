import { Moment } from 'moment';

export type ScheduleEntry = {
  day: number;
  start: string;
  end: string;
};

export type Employee = {
  id: string;
  name: string;
  maxCustomersPerDay: number;
  schedule: ScheduleEntry[];
};

export type Service = {
  id: string;
  name: string;
  price: number;
  duration: number;
};

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'canceled';

export type Appointment = {
  id: string;
  customerName: string;
  employeeId: string;
  serviceId: string;
  dateTime: string;
  status: AppointmentStatus;
  rating?: number;
  review?: string;
  response?: string;
};

export type Stats = {
  total: number;
  pending: number;
  confirmed: number;
  completed: number;
  canceled: number;
  byDay: Record<string, number>;
  byMonth: Record<string, number>;
  revenueByService: Record<string, number>;
  revenueByEmployee: Record<string, number>;
};

export type EmployeeServiceTabProps = {
  employees: Employee[];
  services: Service[];
  employeeRatings: Record<string, { count: number; sum: number }>;
  onAddEmployee: () => void;
  onEditEmployee: (employee: Employee) => void;
  onDeleteEmployee: (id: string) => void;
  onAddService: () => void;
  onEditService: (service: Service) => void;
  onDeleteService: (id: string) => void;
  mode?: 'employees' | 'services' | 'both';
};

export type AppointmentTabProps = {
  appointments: Appointment[];
  employees: Employee[];
  services: Service[];
  onAddAppointment: () => void;
  onEditAppointment: (appointment: Appointment) => void;
  onDeleteAppointment: (id: string) => void;
  onChangeStatus: (id: string, status: AppointmentStatus) => void;
  onReview: (appointment: Appointment) => void;
  onRespondReview: (appointmentId: string, response: string) => void;
};

export type RatingTabProps = {
  appointments: Appointment[];
  employees: Employee[];
  services: Service[];
};

export type StatsTabProps = {
  stats: Stats;
};

export type CommonProps = {
  days: { value: number; label: string }[];
  checkEmployeeSchedule: (employee: Employee, dateTime: Moment, duration: number) => { valid: boolean; message?: string };
  checkAppointmentConflict: (employeeId: string, dateTime: Moment, duration: number, editingId?: string) => { valid: boolean; message?: string };
};
