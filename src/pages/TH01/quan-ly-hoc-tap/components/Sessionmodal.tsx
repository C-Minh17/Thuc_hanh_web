import React from 'react';
import { Modal, Form, Select, DatePicker, InputNumber, Input, Row, Col } from 'antd';
import dayjs from 'dayjs';
import { Subject, StudySession, generateId } from './Types';

const { Option } = Select;
const { TextArea } = Input;

interface SessionModalProps {
  visible: boolean;
  editingSession: StudySession | null;
  subjects: Subject[];
  onSubmit: (session: StudySession) => void;
  onClose: () => void;
}

const SessionModal: React.FC<SessionModalProps> = ({
  visible,
  editingSession,
  subjects,
  onSubmit,
  onClose,
}) => {
  const [form] = Form.useForm();

  React.useEffect(() => {
    if (visible) {
      if (editingSession) {
        form.setFieldsValue({
          ...editingSession,
          date: dayjs(editingSession.date),
        });
      } else {
        form.resetFields();
        form.setFieldsValue({ date: dayjs(), duration: 60 });
      }
    }
  }, [visible, editingSession]);

  const handleSubmit = () => {
    form.validateFields().then(formValues => {
      const session: StudySession = {
        id: editingSession?.id ?? generateId(),
        subjectId: formValues.subjectId,
        date: (formValues.date as dayjs.Dayjs).toISOString(),
        duration: formValues.duration,
        content: formValues.content ?? '',
        note: formValues.note ?? '',
        createdAt: editingSession?.createdAt ?? new Date().toISOString(),
      };
      onSubmit(session);
    });
  };

  return (
    <Modal
      title={editingSession ? 'Sửa buổi học' : 'Thêm buổi học'}
      visible={visible}
      onOk={handleSubmit}
      onCancel={onClose}
      okText={editingSession ? 'Lưu' : 'Thêm'}
      cancelText="Hủy"
      width={520}
      destroyOnClose
    >
      <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
        <Form.Item
          label="Môn học"
          name="subjectId"
          rules={[{ required: true, message: 'Chọn môn học' }]}
        >
          <Select placeholder="Chọn môn...">
            {subjects.map(subject => (
              <Option key={subject.id} value={subject.id}>
                {subject.name}
              </Option>
            ))}
          </Select>
        </Form.Item>
        <Row gutter={12}>
          <Col span={14}>
            <Form.Item
              label="Ngày giờ học"
              name="date"
              rules={[{ required: true, message: 'Chọn ngày giờ' }]}
            >
              <DatePicker showTime format="DD/MM/YYYY HH:mm" style={{ width: '100%' }} />
            </Form.Item>
          </Col>
          <Col span={10}>
            <Form.Item
              label="Thời lượng (phút)"
              name="duration"
              rules={[{ required: true, message: 'Nhập thời lượng' }]}
            >
              <InputNumber min={1} max={480} style={{ width: '100%' }} />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item label="Nội dung đã học" name="content">
          <TextArea rows={3} placeholder="Mô tả nội dung đã học..." />
        </Form.Item>
        <Form.Item label="Ghi chú" name="note">
          <TextArea rows={2} placeholder="Ghi chú thêm (tuỳ chọn)..." />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default SessionModal;