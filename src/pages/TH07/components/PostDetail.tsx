import React, { useEffect, useMemo } from 'react';
import { Button, Typography, Tag, Avatar, Space, Divider, Row, Col, Card } from 'antd';
import { LeftOutlined, UserOutlined, CalendarOutlined, EyeOutlined } from '@ant-design/icons';
import { Post, Author } from '../types';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const { Title, Paragraph, Text } = Typography;

interface PostDetailProps {
    postId: string;
    posts: Post[];
    author: Author;
    onBack: () => void;
    onViewDetail: (id: string) => void;
    incrementView: (id: string) => void;
}

export const PostDetail: React.FC<PostDetailProps> = ({ postId, posts, author, onBack, onViewDetail, incrementView }) => {

    useEffect(() => {
        incrementView(postId);
        window.scrollTo(0, 0);
    }, [postId]);

    const post = useMemo(() => posts.find(p => p.id === postId), [posts, postId]);

    const relatedPosts = useMemo(() => {
        if (!post) return [];
        return posts
            .filter(p => p.id !== post.id && p.status === 'Published')
            .filter(p => p.tags.some(tag => post.tags.includes(tag)))
            .slice(0, 3);
    }, [posts, post]);

    if (!post) {
        return <div>Bài viết không tồn tại.</div>;
    }
    return (
        <div style={{ padding: '24px 0', maxWidth: 800, margin: '0 auto' }}>
            <Button type="link" icon={<LeftOutlined />} onClick={onBack} style={{ marginBottom: 24, padding: 0 }}>
                Quay lại danh sách
            </Button>

            <div style={{ marginBottom: 32 }}>
                {post.tags.map(tag => <Tag color="blue" key={tag}>{tag}</Tag>)}
                <Title level={1} style={{ marginTop: 16, marginBottom: 24 }}>{post.title}</Title>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Space size="large">
                        <Space>
                            <Avatar src={author.avatar} icon={<UserOutlined />} />
                            <Text strong>{author.name}</Text>
                        </Space>
                        <Space style={{ color: 'rgba(0,0,0,0.45)' }}>
                            <CalendarOutlined /> {new Date(post.createdAt).toLocaleDateString('vi-VN')}
                        </Space>
                    </Space>
                    <Space style={{ color: 'rgba(0,0,0,0.45)' }}>
                        <EyeOutlined /> {post.viewCount} lượt xem
                    </Space>
                </div>
            </div>

            {post.thumbnail && (
                <img
                    src={post.thumbnail}
                    alt={post.title}
                    style={{ width: '100%', height: 'auto', maxHeight: 400, objectFit: 'cover', borderRadius: 8, marginBottom: 32 }}
                />
            )}

            <div
                className="markdown-body"
                style={{ fontSize: 16, lineHeight: 1.8, color: '#333' }}
            >
                <style>{`
                    .markdown-body h1, .markdown-body h2, .markdown-body h3 { margin-top: 1.5em; margin-bottom: 0.5em; font-weight: 600; color: #1f1f1f; }
                    .markdown-body h1 { font-size: 2em; border-bottom: 1px solid #eaecef; padding-bottom: 0.3em; }
                    .markdown-body h2 { font-size: 1.5em; }
                    .markdown-body h3 { font-size: 1.25em; }
                    .markdown-body p { margin-top: 0; margin-bottom: 16px; }
                    .markdown-body ul, .markdown-body ol { padding-left: 2em; margin-bottom: 16px; }
                    .markdown-body li { margin-bottom: 0.25em; }
                    .markdown-body strong { font-weight: 600; }
                    .markdown-body em { font-style: italic; }
                `}</style>
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {post.content}
                </ReactMarkdown>
            </div>

            <Divider style={{ margin: '48px 0' }} />

            <div style={{ backgroundColor: '#fafafa', padding: 24, borderRadius: 8 }}>
                <Title level={4} style={{ marginTop: 0 }}>Về tác giả</Title>
                <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                    <Avatar src={author.avatar} size={64} />
                    <div>
                        <Text strong style={{ fontSize: 16 }}>{author.name}</Text>
                        <Paragraph style={{ margin: '8px 0 0 0' }}>{author.bio}</Paragraph>
                    </div>
                </div>
            </div>

            {relatedPosts.length > 0 && (
                <div style={{ marginTop: 48 }}>
                    <Title level={3}>Bài viết liên quan</Title>
                    <Row gutter={[16, 16]}>
                        {relatedPosts.map(relPost => (
                            <Col xs={24} sm={8} key={relPost.id}>
                                <Card
                                    hoverable
                                    size="small"
                                    cover={<img alt={relPost.title} src={relPost.thumbnail} style={{ height: 120, objectFit: 'cover' }} />}
                                    onClick={() => onViewDetail(relPost.id)}
                                >
                                    <Title level={5} ellipsis={{ rows: 2 }} style={{ margin: 0, fontSize: 14 }}>{relPost.title}</Title>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </div>
            )}
        </div>
    );
};
