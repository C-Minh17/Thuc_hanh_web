import React, { useEffect, useMemo, useState } from 'react';
import { message, Row, Col, Tabs } from 'antd';
import moment from 'moment';
import EmployeeServiceTab from './components/EmployeeServiceTab';
import AppointmentTab from './components/AppointmentTab';
import RatingTab from './components/RatingTab';
import StatsTab from './components/StatsTab';
import EmployeeModal from './components/EmployeeModal';
import ServiceModal from './components/ServiceModal';
import AppointmentModal from './components/AppointmentModal';
import ReviewModal from './components/ReviewModal';
import { Appointment, Employee, Service, Stats } from './components/types';

const STORAGE = { employees: 'th03-employees', services: 'th03-services', appointments: 'th03-appointments' };

const TH03Page: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  const [employeeModalVisible, setEmployeeModalVisible] = useState(false);
  const [employeeEditing, setEmployeeEditing] = useState<Employee | null>(null);
  const [serviceModalVisible, setServiceModalVisible] = useState(false);
  const [serviceEditing, setServiceEditing] = useState<Service | null>(null);
  const [appointmentModalVisible, setAppointmentModalVisible] = useState(false);
  const [appointmentEditing, setAppointmentEditing] = useState<Appointment | null>(null);
  const [reviewModalVisible, setReviewModalVisible] = useState(false);
  const [reviewForAppointment, setReviewForAppointment] = useState<Appointment | null>(null);

  useEffect(() => {
    try {
      const savedEmployees = JSON.parse(localStorage.getItem(STORAGE.employees) || '[]') as Employee[];
      const savedServices = JSON.parse(localStorage.getItem(STORAGE.services) || '[]') as Service[];
      const savedAppointments = JSON.parse(localStorage.getItem(STORAGE.appointments) || '[]') as Appointment[];
      setEmployees(savedEmployees);
      setServices(savedServices);
      setAppointments(savedAppointments);
    } catch {
      setEmployees([]);
      setServices([]);
      setAppointments([]);
    }
  }, []);

  useEffect(() => { localStorage.setItem(STORAGE.employees, JSON.stringify(employees)); }, [employees]);
  useEffect(() => { localStorage.setItem(STORAGE.services, JSON.stringify(services)); }, [services]);
  useEffect(() => { localStorage.setItem(STORAGE.appointments, JSON.stringify(appointments)); }, [appointments]);

  const employeeRatings = useMemo(() => {
    const map: Record<string, { count: number; sum: number }> = {};
    appointments.filter((a) => a.status === 'completed' && a.rating).forEach((a) => {
      const id = a.employeeId;
      if (!map[id]) map[id] = { count: 0, sum: 0 };
      map[id].count += 1;
      map[id].sum += a.rating || 0;
    });
    return map;
  }, [appointments]);

  const stats: Stats = useMemo(() => {
    const byDay: Record<string, number> = {};
    const byMonth: Record<string, number> = {};
    const revenueByService: Record<string, number> = {};
    const revenueByEmployee: Record<string, number> = {};

    appointments.forEach((a) => {
      const day = moment(a.dateTime).format('YYYY-MM-DD');
      const month = moment(a.dateTime).format('YYYY-MM');
      byDay[day] = (byDay[day] || 0) + 1;
      byMonth[month] = (byMonth[month] || 0) + 1;

      if (a.status === 'completed') {
        const service = services.find((s) => s.id === a.serviceId);
        if (service) {
          revenueByService[service.name] = (revenueByService[service.name] || 0) + service.price;
        }
        const employee = employees.find((e) => e.id === a.employeeId);
        if (employee) {
          revenueByEmployee[employee.name] = (revenueByEmployee[employee.name] || 0) + (service?.price || 0);
        }
      }
    });

    return { total: appointments.length, pending: appointments.filter((a) => a.status === 'pending').length, confirmed: appointments.filter((a) => a.status === 'confirmed').length, completed: appointments.filter((a) => a.status === 'completed').length, canceled: appointments.filter((a) => a.status === 'canceled').length, byDay, byMonth, revenueByService, revenueByEmployee };
  }, [appointments, services, employees]);

  const checkEmployeeSchedule = (employee: Employee, dateTime: moment.Moment, duration: number) => {
    const day = dateTime.day();
    const schedule = employee.schedule.find((s) => s.day === day);
    if (!schedule) return { valid: false, message: 'Nhân viên không làm việc ngày này' };

    const start = dateTime.clone().hour(Number(schedule.start.split(':')[0])).minute(Number(schedule.start.split(':')[1]));
    const end = dateTime.clone().hour(Number(schedule.end.split(':')[0])).minute(Number(schedule.end.split(':')[1]));
    const appointmentEnd = dateTime.clone().add(duration, 'minutes');

    if (dateTime.isBefore(start) || appointmentEnd.isAfter(end)) return { valid: false, message: `Lịch hẹn phải trong ${schedule.start}-${schedule.end}` };
    return { valid: true };
  };

  const checkAppointmentConflict = (employeeId: string, dateTime: moment.Moment, duration: number, editingId?: string) => {
    const selectedStart = dateTime.clone();
    const selectedEnd = selectedStart.clone().add(duration, 'minutes');
    const employeeAppointments = appointments.filter((a) => a.employeeId === employeeId && a.id !== editingId && a.status !== 'canceled');

    const conflict = employeeAppointments.some((a) => {
      const aService = services.find((s) => s.id === a.serviceId);
      if (!aService) return false;
      const aStart = moment(a.dateTime);
      const aEnd = aStart.clone().add(aService.duration, 'minutes');
      return selectedStart.isBefore(aEnd) && aStart.isBefore(selectedEnd);
    });

    if (conflict) return { valid: false, message: 'Trùng lịch với lịch hẹn khác của nhân viên' };

    const countDay = employeeAppointments.filter((a) => moment(a.dateTime).format('YYYY-MM-DD') === selectedStart.format('YYYY-MM-DD')).length;
    const employee = employees.find((e) => e.id === employeeId);
    if (employee && countDay >= employee.maxCustomersPerDay) return { valid: false, message: 'Nhân viên đã đạt giới hạn khách/ngày' };

    return { valid: true };
  };

  const onSaveEmployee = (employee: Employee) => {
    setEmployees((prev) => (prev.some((e) => e.id === employee.id) ? prev.map((e) => (e.id === employee.id ? employee : e)) : [...prev, employee]));
  };

  const onSaveService = (service: Service) => {
    setServices((prev) => (prev.some((s) => s.id === service.id) ? prev.map((s) => (s.id === service.id ? service : s)) : [...prev, service]));
  };

  const onSaveAppointment = (appointment: Appointment) => {
    const service = services.find((s) => s.id === appointment.serviceId);
    const employee = employees.find((e) => e.id === appointment.employeeId);
    if (!service || !employee) { message.error('Dịch vụ hoặc nhân viên không hợp lệ'); return; }

    const dateTime = moment(appointment.dateTime);
    const sch = checkEmployeeSchedule(employee, dateTime, service.duration);
    if (!sch.valid) { message.error(sch.message); return; }

    const conf = checkAppointmentConflict(employee.id, dateTime, service.duration, appointment.id);
    if (!conf.valid) { message.error(conf.message); return; }

    setAppointments((prev) => (prev.some((a) => a.id === appointment.id) ? prev.map((a) => (a.id === appointment.id ? appointment : a)) : [...prev, appointment]));
  };

  const onSaveReview = (appointmentId: string, rating: number, review: string) => {
    setAppointments((prev) => prev.map((a) => (a.id === appointmentId ? { ...a, rating, review } : a)));
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>Quản lý đặt lịch dịch vụ (TH03)</h2>
      <Tabs defaultActiveKey='1'>
        <Tabs.TabPane tab='Nhân viên' key='1'>
          <Row gutter={16}>
            <Col xs={24} md={24}>
              <EmployeeServiceTab
                mode='employees'
                employees={employees}
                services={services}
                employeeRatings={employeeRatings}
                onAddEmployee={() => { setEmployeeEditing(null); setEmployeeModalVisible(true); }}
                onEditEmployee={(e) => { setEmployeeEditing(e); setEmployeeModalVisible(true); }}
                onDeleteEmployee={(id) => setEmployees((prev) => prev.filter((e) => e.id !== id))}
                onAddService={() => { setServiceEditing(null); setServiceModalVisible(true); }}
                onEditService={(s) => { setServiceEditing(s); setServiceModalVisible(true); }}
                onDeleteService={(id) => setServices((prev) => prev.filter((s) => s.id !== id))}
              />
            </Col>
          </Row>
        </Tabs.TabPane>
        <Tabs.TabPane tab='Dịch vụ' key='2'>
          <Row gutter={16}>
            <Col xs={24} md={24}>
              <EmployeeServiceTab
                mode='services'
                employees={employees}
                services={services}
                employeeRatings={employeeRatings}
                onAddEmployee={() => { setEmployeeEditing(null); setEmployeeModalVisible(true); }}
                onEditEmployee={(e) => { setEmployeeEditing(e); setEmployeeModalVisible(true); }}
                onDeleteEmployee={(id) => setEmployees((prev) => prev.filter((e) => e.id !== id))}
                onAddService={() => { setServiceEditing(null); setServiceModalVisible(true); }}
                onEditService={(s) => { setServiceEditing(s); setServiceModalVisible(true); }}
                onDeleteService={(id) => setServices((prev) => prev.filter((s) => s.id !== id))}
              />
            </Col>
          </Row>
        </Tabs.TabPane>
        <Tabs.TabPane tab='Lịch hẹn' key='3'>
          <AppointmentTab
            appointments={appointments}
            employees={employees}
            services={services}
            onAddAppointment={() => { setAppointmentEditing(null); setAppointmentModalVisible(true); }}
            onEditAppointment={(a) => { setAppointmentEditing(a); setAppointmentModalVisible(true); }}
            onDeleteAppointment={(id) => setAppointments((prev) => prev.filter((a) => a.id !== id))}
            onChangeStatus={(id, status) => setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)))}
            onReview={(a) => { setReviewForAppointment(a); setReviewModalVisible(true); }}
            onRespondReview={(id, response) => setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, response } : a)))}
          />
        </Tabs.TabPane>
        <Tabs.TabPane tab='Đánh giá' key='4'>
          <RatingTab appointments={appointments} employees={employees} services={services} />
        </Tabs.TabPane>
        <Tabs.TabPane tab='Thống kê' key='5'>
          <StatsTab stats={stats} />
        </Tabs.TabPane>
      </Tabs>

      <EmployeeModal visible={employeeModalVisible} onClose={() => setEmployeeModalVisible(false)} onSave={onSaveEmployee} editingEmployee={employeeEditing} />
      <ServiceModal visible={serviceModalVisible} onClose={() => setServiceModalVisible(false)} onSave={onSaveService} editingService={serviceEditing} />
      <AppointmentModal visible={appointmentModalVisible} onClose={() => setAppointmentModalVisible(false)} onSave={onSaveAppointment} editingAppointment={appointmentEditing} employees={employees} services={services} />
      <ReviewModal visible={reviewModalVisible} onClose={() => setReviewModalVisible(false)} onSave={onSaveReview} appointment={reviewForAppointment} />
    </div>
  );
};

export default TH03Page;

