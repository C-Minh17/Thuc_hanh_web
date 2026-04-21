import React, { useState } from 'react';
import { Table, Button, Space, Input, Popconfirm, Form, message, Modal } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Tag as ITag } from '../types';

interface AdminTagsProps {
    tags: ITag[];
    addTag: (tag: ITag) => void;
    updateTag: (tag: ITag) => void;
    deleteTag: (id: string) => void;
}

export const AdminTags: React.FC<AdminTagsProps> = ({ tags, addTag, updateTag, deleteTag }) => {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingTag, setEditingTag] = useState<ITag | null>(null);
    const [form] = Form.useForm();

    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
        },
        {
            title: 'Tên Thẻ',
            dataIndex: 'name',
            key: 'name',
            render: (text: string) => <strong>{text}</strong>,
        },
        {
            title: 'Số bài viết sử dụng',
            dataIndex: 'count',
            key: 'count',
        },
        {
            title: 'Hành động',
            key: 'action',
            render: (_: any, record: ITag) => (
                <Space size="middle">
                    <Button
                        type="text"
                        icon={<EditOutlined />}
                        onClick={() => openModal(record)}
                    />
                    <Popconfirm
                        title="Bạn có chắc chắn muốn xóa thẻ này?"
                        onConfirm={() => handleDelete(record.id, record.count)}
                        okText="Có"
                        cancelText="Không"
                    >
                        <Button type="text" danger icon={<DeleteOutlined />} />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    const handleDelete = (id: string, count: number) => {
        if (count > 0) {
            message.warning('Không thể xóa thẻ đang được sử dụng trong bài viết!');
            return;
        }
        deleteTag(id);
        message.success('Đã xóa thẻ');
    };

    const openModal = (tag?: ITag) => {
        if (tag) {
            setEditingTag(tag);
            form.setFieldsValue(tag);
        } else {
            setEditingTag(null);
            form.resetFields();
        }
        setIsModalVisible(true);
    };

    const handleCancel = () => {
        setIsModalVisible(false);
        form.resetFields();
    };

    const handleSave = () => {
        form.validateFields().then(values => {
            const isExist = tags.find(t => t.name.toLowerCase() === values.name.toLowerCase() && t.id !== editingTag?.id);
            if (isExist) {
                message.error('Tên thẻ đã tồn tại!');
                return;
            }

            if (editingTag) {
                updateTag({ ...editingTag, ...values });
                message.success('Cập nhật thẻ thành công');
            } else {
                const newTag: ITag = {
                    id: 't' + Date.now(),
                    name: values.name,
                    count: 0
                };
                addTag(newTag);
                message.success('Thêm thẻ mới thành công');
            }
            handleCancel();
        });
    };

    return (
        <div style={{ padding: '24px 0', maxWidth: 800, margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <h2>Quản lý Thẻ (Tags)</h2>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => openModal()}>
                    Thêm thẻ mới
                </Button>
            </div>

            <Table
                columns={columns}
                dataSource={tags}
                rowKey="id"
                pagination={{ pageSize: 10 }}
            />

            <Modal
                title={editingTag ? "Sửa thẻ" : "Thêm thẻ mới"}
                visible={isModalVisible}
                onOk={handleSave}
                onCancel={handleCancel}
                okText="Lưu"
                cancelText="Hủy"
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        name="name"
                        label="Tên thẻ"
                        rules={[{ required: true, message: 'Vui lòng nhập tên thẻ' }]}
                    >
                        <Input autoFocus placeholder="Ví dụ: ReactJS..." />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};
