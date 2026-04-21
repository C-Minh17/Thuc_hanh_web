import React, { useState } from 'react';
import { Table, Button, Space, Tag, Popconfirm, Input, Select, Modal, Form, message } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Post, PostStatus, Tag as ITag } from '../types';

const { Option } = Select;

interface AdminPostsProps {
    posts: Post[];
    tags: ITag[];
    addPost: (post: Post) => void;
    updatePost: (post: Post) => void;
    deletePost: (id: string) => void;
}

export const AdminPosts: React.FC<AdminPostsProps> = ({ posts, tags, addPost, updatePost, deletePost }) => {
    const [searchText, setSearchText] = useState('');
    const [filterStatus, setFilterStatus] = useState<PostStatus | 'All'>('All');

    // Modal state
    const [modalVisible, setModalVisible] = useState(false);
    const [editingPost, setEditingPost] = useState<Post | null>(null);
    const [form] = Form.useForm();

    const filteredPosts = posts.filter(p => {
        const matchTitle = p.title.toLowerCase().includes(searchText.toLowerCase());
        const matchStatus = filterStatus === 'All' || p.status === filterStatus;
        return matchTitle && matchStatus;
    }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const columns = [
        {
            title: 'Tiêu đề',
            dataIndex: 'title',
            key: 'title',
            render: (text: string) => <strong>{text}</strong>,
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            render: (status: PostStatus) => (
                <Tag color={status === 'Published' ? 'green' : 'orange'}>
                    {status === 'Published' ? 'Đã đăng' : 'Bản nháp'}
                </Tag>
            ),
        },
        {
            title: 'Thẻ',
            key: 'tags',
            dataIndex: 'tags',
            render: (postTags: string[]) => (
                <>
                    {postTags.map(tag => <Tag key={tag} color="blue">{tag}</Tag>)}
                </>
            ),
        },
        {
            title: 'Lượt xem',
            dataIndex: 'viewCount',
            key: 'viewCount',
        },
        {
            title: 'Ngày tạo',
            dataIndex: 'createdAt',
            key: 'createdAt',
            render: (dateStr: string) => new Date(dateStr).toLocaleString('vi-VN'),
        },
        {
            title: 'Hành động',
            key: 'action',
            render: (_: any, record: Post) => (
                <Space size="middle">
                    <Button
                        type="text"
                        icon={<EditOutlined />}
                        onClick={() => openModal(record)}
                    />
                    <Popconfirm
                        title="Bạn có chắc chắn muốn xóa bài viết này?"
                        onConfirm={() => {
                            deletePost(record.id);
                            message.success('Đã xóa bài viết');
                        }}
                        okText="Có"
                        cancelText="Không"
                    >
                        <Button type="text" danger icon={<DeleteOutlined />} />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    const openModal = (post?: Post) => {
        if (post) {
            setEditingPost(post);
            form.setFieldsValue(post);
        } else {
            setEditingPost(null);
            form.resetFields();
            form.setFieldsValue({ status: 'Draft', tags: [] });
        }
        setModalVisible(true);
    };

    const closeModal = () => {
        setModalVisible(false);
        form.resetFields();
    };

    const handleSave = () => {
        form.validateFields().then(values => {
            if (editingPost) {
                updatePost({ ...editingPost, ...values });
                message.success('Cập nhật bài viết thành công');
            } else {
                const newPost: Post = {
                    id: 'p' + Date.now(),
                    ...values,
                    authorId: 'author1',
                    viewCount: 0,
                    createdAt: new Date().toISOString()
                };
                addPost(newPost);
                message.success('Thêm bài viết thành công');
            }
            closeModal();
        }).catch(info => {
            console.log('Validate Failed:', info);
        });
    };

    return (
        <div style={{ padding: '24px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <Space>
                    <Input.Search
                        placeholder="Tìm theo tiêu đề"
                        allowClear
                        onSearch={setSearchText}
                        onChange={e => setSearchText(e.target.value)}
                        style={{ width: 250 }}
                    />
                    <Select value={filterStatus} onChange={setFilterStatus} style={{ width: 120 }}>
                        <Option value="All">Tất cả</Option>
                        <Option value="Published">Đã đăng</Option>
                        <Option value="Draft">Bản nháp</Option>
                    </Select>
                </Space>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => openModal()}>
                    Thêm bài viết
                </Button>
            </div>

            <Table
                columns={columns}
                dataSource={filteredPosts}
                rowKey="id"
                pagination={{ pageSize: 10 }}
            />

            <Modal
                title={editingPost ? "Sửa bài viết" : "Thêm bài viết mới"}
                width={720}
                onCancel={closeModal}
                visible={modalVisible}
                onOk={handleSave}
                okText="Lưu"
                cancelText="Hủy"
            >
                <Form form={form} layout="vertical">
                    <Form.Item name="title" label="Tiêu đề" rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}>
                        <Input placeholder="Nhập tiêu đề..." />
                    </Form.Item>

                    <Form.Item name="slug" label="Slug (URL)" rules={[{ required: true, message: 'Vui lòng nhập slug' }]}>
                        <Input placeholder="vi-du-bai-viet" />
                    </Form.Item>

                    <Form.Item name="thumbnail" label="Ảnh đại diện (URL)">
                        <Input placeholder="https://..." />
                    </Form.Item>

                    <Form.Item name="tags" label="Thẻ">
                        <Select mode="tags" placeholder="Chọn hoặc nhập thẻ mới">
                            {tags.map(tag => <Option key={tag.name} value={tag.name}>{tag.name}</Option>)}
                        </Select>
                    </Form.Item>

                    <Form.Item name="status" label="Trạng thái">
                        <Select>
                            <Option value="Draft">Bản nháp</Option>
                            <Option value="Published">Đã đăng</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item name="summary" label="Tóm tắt">
                        <Input.TextArea rows={2} placeholder="Vài dòng tóm tắt..." />
                    </Form.Item>

                    <Form.Item name="content" label="Nội dung bài viết (Hỗ trợ Markdown)" rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}>
                        <Input.TextArea rows={12} placeholder="# Tiêu đề lớn\n\nNội dung..." />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};
