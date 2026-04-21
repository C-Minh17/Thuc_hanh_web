import React from 'react';
import { Card, Avatar, Typography, Divider, Space, Tag } from 'antd';
import { UserOutlined, GithubOutlined, FacebookOutlined, LinkedinOutlined } from '@ant-design/icons';
import { Author } from '../types';

const { Title, Paragraph } = Typography;

interface AboutProps {
    author: Author;
}

export const About: React.FC<AboutProps> = ({ author }) => {
    return (
        <div style={{ padding: '40px 0', display: 'flex', justifyContent: 'center' }}>
            <Card style={{ width: '100%', maxWidth: 600, textAlign: 'center', borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                <Avatar
                    src={author.avatar}
                    size={120}
                    icon={<UserOutlined />}
                    style={{ border: '4px solid #fff', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', marginTop: -60, backgroundColor: '#f0f0f0' }}
                />

                <Title level={2} style={{ marginTop: 16 }}>{author.name}</Title>
                <Paragraph type="secondary" style={{ fontSize: 16 }}>
                    {author.bio}
                </Paragraph>

                <Divider>Kỹ Năng</Divider>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>
                    {author.skills.map(skill => (
                        <Tag color="cyan" key={skill} style={{ padding: '4px 12px', fontSize: 14 }}>{skill}</Tag>
                    ))}
                </div>

                <Divider>Kết Nối</Divider>
                <Space size="large">
                    {author.socials.github && (
                        <a href={author.socials.github} target="_blank" rel="noreferrer">
                            <GithubOutlined style={{ fontSize: 28, color: '#333' }} />
                        </a>
                    )}
                    {author.socials.facebook && (
                        <a href={author.socials.facebook} target="_blank" rel="noreferrer">
                            <FacebookOutlined style={{ fontSize: 28, color: '#1877F2' }} />
                        </a>
                    )}
                    {author.socials.linkedin && (
                        <a href={author.socials.linkedin} target="_blank" rel="noreferrer">
                            <LinkedinOutlined style={{ fontSize: 28, color: '#0A66C2' }} />
                        </a>
                    )}
                </Space>
            </Card>
        </div>
    );
};
