export interface Author {
    id: string;
    name: string;
    avatar: string;
    bio: string;
    skills: string[];
    socials: {
        facebook?: string;
        github?: string;
        linkedin?: string;
    };
}

export interface Tag {
    id: string;
    name: string;
    count: number;
}

export type PostStatus = 'Draft' | 'Published';

export interface Post {
    id: string;
    title: string;
    slug: string;
    summary: string;
    content: string;
    thumbnail: string;
    tags: string[];
    authorId: string;
    viewCount: number;
    createdAt: string;
    status: PostStatus;
}
