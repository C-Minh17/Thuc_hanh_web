import { useEffect } from 'react';
import { Modal, Form, Input, DatePicker, Select } from 'antd';
import moment from 'moment';
import { Task } from '../useTaskData';

const { Option } = Select;

interface TaskModalProps {
  visible: boolean;
  onCancel: () => void;
  onOk: (values: any) => void;
  editingTask: Task | null;
}

const TaskModal = ({ visible, onCancel, onOk, editingTask }: TaskModalProps) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      if (editingTask) {
        form.setFieldsValue({
          ...editingTask,
          deadline: editingTask.deadline ? moment(editingTask.deadline) : undefined,
        });
      } else {
        form.resetFields();
      }
    }
  }, [visible, editingTask, form]);

  const handleOk = () => {
    form
      .validateFields()
      .then((values) => {
        onOk({
          ...values,
          deadline: values.deadline ? values.deadline.toISOString() : undefined,
          status: editingTask ? editingTask.status : 'Todo', // default status on create
        });
      })
      .catch((info) => {
        console.log('Validate Failed:', info);
      });
  };

  return (
    <Modal
      title={editingTask ? 'Chỉnh sửa công việc' : 'Thêm công việc mới'}
      visible={visible}
      onOk={handleOk}
      onCancel={onCancel}
      okText="Lưu"
      cancelText="Hủy"
      destroyOnClose
    >
      <Form form={form} layout="vertical" name="task_form">
        <Form.Item
          name="title"
          label="Tên công việc"
          rules={[{ required: true, message: 'Vui lòng nhập tên công việc!' }]}
        >
          <Input placeholder="Nhập tên công việc" />
        </Form.Item>

        <Form.Item name="description" label="Mô tả">
          <Input.TextArea rows={4} placeholder="Nhập mô tả" />
        </Form.Item>

        <Form.Item
          name="deadline"
          label="Thời hạn (Deadline)"
          rules={[{ required: true, message: 'Vui lòng chọn thời hạn!' }]}
        >
          <DatePicker style={{ width: '100%' }} format="YYYY-MM-DD" />
        </Form.Item>

        <Form.Item
          name="priority"
          label="Mức độ ưu tiên"
          rules={[{ required: true, message: 'Vui lòng chọn mức độ ưu tiên!' }]}
          initialValue="Medium"
        >
          <Select placeholder="Chọn mức độ ưu tiên">
            <Option value="High">Cao</Option>
            <Option value="Medium">Trung bình</Option>
            <Option value="Low">Thấp</Option>
          </Select>
        </Form.Item>

        <Form.Item name="tags" label="Thẻ (Tags)">
          <Select
            mode="tags"
            style={{ width: '100%' }}
            placeholder="Nhập thẻ và nhấn Enter"
            tokenSeparators={[',']}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default TaskModal;
