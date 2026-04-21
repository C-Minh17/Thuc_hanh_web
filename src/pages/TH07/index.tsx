import React, { useState } from 'react';
import { Layout, Menu, Typography } from 'antd';
import { HomeOutlined, InfoCircleOutlined, FormOutlined, TagsOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-layout';

import { useBlogData } from './useBlogData';
import { Home } from './components/Home';
import { PostDetail } from './components/PostDetail';
import { About } from './components/About';
import { AdminPosts } from './components/AdminPosts';
import { AdminTags } from './components/AdminTags';

const { Header, Content } = Layout;
const { Title } = Typography;

export default function BlogApp() {
    const {
        posts, tags, author,
        addPost, updatePost, deletePost, incrementView,
        addTag, updateTag, deleteTag
    } = useBlogData();

    const [currentView, setCurrentView] = useState<'home' | 'about' | 'admin-posts' | 'admin-tags' | 'detail'>('home');
    const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

    const handleMenuClick = (e: any) => {
        setCurrentView(e.key);
        window.scrollTo(0, 0);
    };

    const handleViewDetail = (id: string) => {
        setSelectedPostId(id);
        setCurrentView('detail');
    };

    const handleBackHome = () => {
        setCurrentView('home');
        setSelectedPostId(null);
    };

    const dynamicTags = tags.map(tag => {
        const count = posts.filter(p => p.tags.includes(tag.name)).length;
        return { ...tag, count };
    });

    const renderContent = () => {
        switch (currentView) {
            case 'home':
                return <Home posts={posts} author={author} allTags={dynamicTags} onViewDetail={handleViewDetail} />;
            case 'detail':
                return selectedPostId ? (
                    <PostDetail
                        postId={selectedPostId}
                        posts={posts}
                        author={author}
                        incrementView={incrementView}
                        onBack={handleBackHome}
                        onViewDetail={handleViewDetail}
                    />
                ) : <Home posts={posts} author={author} allTags={dynamicTags} onViewDetail={handleViewDetail} />;
            case 'about':
                return <About author={author} />;
            case 'admin-posts':
                return <AdminPosts posts={posts} tags={dynamicTags} addPost={addPost} updatePost={updatePost} deletePost={deletePost} />;
            case 'admin-tags':
                return <AdminTags tags={dynamicTags} addTag={addTag} updateTag={updateTag} deleteTag={deleteTag} />;
            default:
                return <Home posts={posts} author={author} allTags={dynamicTags} onViewDetail={handleViewDetail} />;
        }
    };

    return (
        <PageContainer
            header={{
                title: 'Blog Cá Nhân',
                breadcrumb: {}
            }}
        >
            <Layout style={{ backgroundColor: 'transparent' }}>
                <Header style={{ display: 'flex', alignItems: 'center', background: '#fff', padding: '0 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', position: 'sticky', top: 0, zIndex: 10, borderRadius: 8, marginBottom: 24 }}>
                    <div style={{ fontSize: 20, fontWeight: 'bold', color: '#1890ff', cursor: 'pointer', marginRight: 40, whiteSpace: 'nowrap' }} onClick={handleBackHome}>
                        Minh's Blog
                    </div>
                    <Menu
                        mode="horizontal"
                        selectedKeys={[currentView === 'detail' ? 'home' : currentView]}
                        onClick={handleMenuClick}
                        style={{ flex: 'auto', borderBottom: 'none' }}
                    >
                        <Menu.Item key="home" icon={<HomeOutlined />}>Trang chủ</Menu.Item>
                        <Menu.Item key="about" icon={<InfoCircleOutlined />}>Giới thiệu</Menu.Item>
                        <Menu.Item key="admin-posts" icon={<FormOutlined />}>Quản lý Bài viết</Menu.Item>
                        <Menu.Item key="admin-tags" icon={<TagsOutlined />}>Quản lý Thẻ</Menu.Item>
                    </Menu>
                </Header>
                <Content style={{ minHeight: 'calc(100vh - 200px)', background: 'transparent' }}>
                    {renderContent()}
                </Content>
            </Layout>
        </PageContainer>
    );
}
