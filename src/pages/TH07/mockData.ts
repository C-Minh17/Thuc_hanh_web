import { Author, Post, Tag } from './types';

export const mockAuthor: Author = {
    id: 'author1',
    name: 'Nguyễn Văn Minh',
    avatar: 'https://i.pravatar.cc/300',
    bio: 'Tôi là một nhà phát triển phần mềm đam mê công nghệ và thiết kế giao diện.',
    skills: ['React', 'TypeScript', 'Node.js', 'Ant Design'],
    socials: {
        github: 'https://github.com',
        facebook: 'https://facebook.com',
        linkedin: 'https://linkedin.com'
    }
};

export const mockTags: Tag[] = [
    { id: 't1', name: 'React', count: 2 },
    { id: 't2', name: 'JavaScript', count: 1 },
    { id: 't3', name: 'UI/UX', count: 1 },
];

export const mockPosts: Post[] = [
    {
        id: 'p1',
        title: 'Hướng dẫn cơ bản React Hooks',
        slug: 'huong-dan-co-ban-react-hooks',
        summary: 'Tìm hiểu cách sử dụng useState, useEffect cơ bản.',
        content: '# React Hooks\n\nReact Hooks đã thay đổi cách chúng ta viết React components.\n\n## useState\nCho phép bạn thêm state vào functional component.\n\n## useEffect\nCho phép bạn xử lý **side effects**.',
        thumbnail: 'https://picsum.photos/id/1015/400/250',
        tags: ['React', 'JavaScript'],
        authorId: 'author1',
        viewCount: 152,
        createdAt: new Date().toISOString(),
        status: 'Published'
    },
    {
        id: 'p2',
        title: 'Thiết kế UI/UX hiện đại',
        slug: 'thiet-ke-ui-ux-hien-dai',
        summary: 'Các xu hướng thiết kế UI/UX nổi bật trong năm nay.',
        content: '# Xu hướng UI/UX\n\nNăm nay, xu hướng *Glassmorphism* đang rất thịnh hành.\n\n- Đẹp mắt\n- Độc đáo\n- Tinh tế',
        thumbnail: 'https://picsum.photos/id/1025/400/250',
        tags: ['UI/UX'],
        authorId: 'author1',
        viewCount: 304,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        status: 'Published'
    },
    {
        id: 'p3',
        title: 'Quản lý state với Umi và Dva',
        slug: 'quan-ly-state-umi-dva',
        summary: 'Cách tạo model và cập nhật state thông qua effects và reducers.',
        content: '# Dva Models\nBài viết này đang được xây dựng...',
        thumbnail: 'https://picsum.photos/id/1040/400/250',
        tags: ['React'],
        authorId: 'author1',
        viewCount: 0,
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        status: 'Draft'
    }
];
