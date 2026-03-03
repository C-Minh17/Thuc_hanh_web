import React from 'react';
import { Modal, Form, Input } from 'antd';
import { Subject, generateId } from './Types';

interface SubjectModalProps {
  visible: boolean;
  editingSubject: Subject | null;
  onSubmit: (subject: Subject) => void;
  onClose: () => void;
}

const SubjectModal: React.FC<SubjectModalProps> = ({
  visible,
  editingSubject,
  onSubmit,
  onClose,
}) => {
  const [form] = Form.useForm();

  React.useEffect(() => {
    if (visible) {
      editingSubject ? form.setFieldsValue(editingSubject) : form.resetFields();
    }
  }, [visible, editingSubject]);

  const handleSubmit = () => {
    form.validateFields().then(formValues => {
      const subject: Subject = editingSubject
        ? { ...editingSubject, ...formValues }
        : { id: generateId(), ...formValues };
      onSubmit(subject);
    });
  };

  return (
    <Modal
      title={editingSubject ? 'Sửa môn học' : 'Thêm môn học'}
      visible={visible}
      onOk={handleSubmit}
      onCancel={onClose}
      okText={editingSubject ? 'Lưu' : 'Thêm'}
      cancelText="Hủy"
      destroyOnClose
    >
      <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
        <Form.Item
          label="Tên môn học"
          name="name"
          rules={[{ required: true, message: 'Nhập tên môn' }]}
        >
          <Input placeholder="VD: Toán, Văn, Tiếng Anh..." />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default SubjectModal;