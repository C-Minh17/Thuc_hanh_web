import React, { useState, useMemo, useEffect } from 'react';
import { Row, Col, Card, Typography, Pagination, Tag, Input, Avatar, Space } from 'antd';
import { UserOutlined, CalendarOutlined, EyeOutlined } from '@ant-design/icons';
import { Post, Author, Tag as ITag } from '../types';
import debounce from 'lodash/debounce';

const { Title, Paragraph, Text } = Typography;
const { Search } = Input;

interface HomeProps {
    posts: Post[];
    author: Author;
    allTags: ITag[];
    onViewDetail: (postId: string) => void;
}

export const Home: React.FC<HomeProps> = ({ posts, author, allTags, onViewDetail }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedTag, setSelectedTag] = useState<string | null>(null);
    const pageSize = 9;

    const handleSearch = useMemo(() => debounce((value: string) => {
        setSearchTerm(value);
        setCurrentPage(1);
    }, 300), []);

    useEffect(() => {
        return () => {
            handleSearch.cancel();
        };
    }, [handleSearch]);

    const filteredPosts = useMemo(() => {
        return posts
            .filter(post => post.status === 'Published')
            .filter(post => {
                const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    post.summary.toLowerCase().includes(searchTerm.toLowerCase());
                const matchesTag = selectedTag ? post.tags.includes(selectedTag) : true;
                return matchesSearch && matchesTag;
            })
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }, [posts, searchTerm, selectedTag]);

    const paginatedPosts = useMemo(() => {
        const start = (currentPage - 1) * pageSize;
        return filteredPosts.slice(start, start + pageSize);
    }, [filteredPosts, currentPage]);

    return (
        <div style={{ padding: '24px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 16 }}>
                <div>
                    <Title level={2} style={{ margin: 0 }}>Bài Viết Mới</Title>
                    {selectedTag && (
                        <Tag
                            closable
                            onClose={() => setSelectedTag(null)}
                            color="blue"
                            style={{ marginTop: 8, padding: '4px 10px', fontSize: 14 }}
                        >
                            Đang lọc thẻ: {selectedTag}
                        </Tag>
                    )}
                </div>
                <Search
                    placeholder="Tìm kiếm bài viết..."
                    onChange={e => handleSearch(e.target.value)}
                    style={{ width: 300 }}
                    size="large"
                    allowClear
                />
            </div>

            <Row gutter={[24, 24]}>
                {paginatedPosts.map(post => (
                    <Col xs={24} sm={12} lg={8} key={post.id}>
                        <Card
                            hoverable
                            cover={<img alt={post.title} src={post.thumbnail} style={{ height: 200, objectFit: 'cover' }} />}
                            onClick={() => onViewDetail(post.id)}
                            style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
                            bodyStyle={{ flex: 1, display: 'flex', flexDirection: 'column' }}
                        >
                            <div style={{ marginBottom: 12 }}>
                                {post.tags.map(tag => (
                                    <Tag
                                        color="blue"
                                        key={tag}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedTag(tag);
                                            setCurrentPage(1);
                                        }}
                                    >
                                        {tag}
                                    </Tag>
                                ))}
                            </div>
                            <Title level={4} style={{ marginBottom: 12, height: 56, overflow: 'hidden' }}>{post.title}</Title>
                            <Paragraph type="secondary" ellipsis={{ rows: 3 }} style={{ flex: 1 }}>
                                {post.summary}
                            </Paragraph>
                            <div style={{ marginTop: 'auto', paddingTop: 16, borderTop: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Space>
                                    <Avatar src={author.avatar} size="small" icon={<UserOutlined />} />
                                    <Text type="secondary" style={{ fontSize: 13 }}>{author.name}</Text>
                                </Space>
                                <Space style={{ fontSize: 12, color: 'rgba(0,0,0,0.45)' }}>
                                    <Space><CalendarOutlined /> {new Date(post.createdAt).toLocaleDateString('vi-VN')}</Space>
                                    <Space><EyeOutlined /> {post.viewCount}</Space>
                                </Space>
                            </div>
                        </Card>
                    </Col>
                ))}
            </Row>

            {filteredPosts.length > 0 ? (
                <div style={{ textAlign: 'center', marginTop: 32 }}>
                    <Pagination
                        current={currentPage}
                        pageSize={pageSize}
                        total={filteredPosts.length}
                        onChange={page => setCurrentPage(page)}
                        showSizeChanger={false}
                    />
                </div>
            ) : (
                <div style={{ textAlign: 'center', padding: '50px 0', color: '#999' }}>
                    Không tìm thấy bài viết nào phù hợp.
                </div>
            )}
        </div>
    );
};
