import React from 'react';
import { Modal, Form, Select, InputNumber } from 'antd';
import dayjs from 'dayjs';
import { Subject, MonthlyGoal, generateId } from './Types';

const { Option } = Select;

interface GoalModalProps {
  visible: boolean;
  editingGoal: MonthlyGoal | null;
  subjects: Subject[];
  currentMonth: string;
  onSubmit: (goal: MonthlyGoal) => void;
  onClose: () => void;
}

const GoalModal: React.FC<GoalModalProps> = ({
  visible,
  editingGoal,
  subjects,
  currentMonth,
  onSubmit,
  onClose,
}) => {
  const [form] = Form.useForm();
  const displayMonth = dayjs(currentMonth + '-01').format('MM/YYYY');

  React.useEffect(() => {
    if (visible) {
      if (editingGoal) {
        form.setFieldsValue({
          subjectId: editingGoal.subjectId,
          targetHours: Math.round(editingGoal.targetMinutes / 60),
        });
      } else {
        form.resetFields();
        form.setFieldsValue({ targetHours: 10 });
      }
    }
  }, [visible, editingGoal]);

  const handleSubmit = () => {
    form.validateFields().then(formValues => {
      const goal: MonthlyGoal = {
        id: editingGoal?.id ?? generateId(),
        subjectId: formValues.subjectId,
        month: currentMonth,
        targetMinutes: formValues.targetHours * 60,
      };
      onSubmit(goal);
    });
  };

  return (
    <Modal
      title={editingGoal ? 'Sửa mục tiêu' : 'Đặt mục tiêu học tập'}
      visible={visible}
      onOk={handleSubmit}
      onCancel={onClose}
      okText={editingGoal ? 'Lưu' : 'Đặt mục tiêu'}
      cancelText="Hủy"
      destroyOnClose
    >
      <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
        <Form.Item
          label="Môn học / Loại mục tiêu"
          name="subjectId"
          rules={[{ required: true, message: 'Chọn môn' }]}
        >
          <Select
            placeholder="Chọn môn hoặc tổng thời lượng..."
            disabled={!!editingGoal}
          >
            <Option value="total">Tổng thời lượng học</Option>
            {subjects.map(subject => (
              <Option key={subject.id} value={subject.id}>
                {subject.name}
              </Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item
          label={`Mục tiêu số giờ trong tháng ${displayMonth}`}
          name="targetHours"
          rules={[{ required: true, message: 'Nhập số giờ' }]}
        >
          <InputNumber min={1} max={500} addonAfter="giờ" style={{ width: '100%' }} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default GoalModal;