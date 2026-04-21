import { useState, useEffect } from 'react';
import { Post, Tag, Author } from './types';
import { mockPosts, mockTags, mockAuthor } from './mockData';

export function useBlogData() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [tags, setTags] = useState<Tag[]>([]);
    const [author, setAuthor] = useState<Author>(mockAuthor);

    useEffect(() => {
        const savedPosts = localStorage.getItem('th07_posts');
        const savedTags = localStorage.getItem('th07_tags');

        if (savedPosts) {
            setPosts(JSON.parse(savedPosts));
        } else {
            setPosts(mockPosts);
            localStorage.setItem('th07_posts', JSON.stringify(mockPosts));
        }

        if (savedTags) {
            setTags(JSON.parse(savedTags));
        } else {
            setTags(mockTags);
            localStorage.setItem('th07_tags', JSON.stringify(mockTags));
        }
    }, []);

    useEffect(() => {
        if (posts.length > 0) {
            localStorage.setItem('th07_posts', JSON.stringify(posts));
        }
    }, [posts]);

    useEffect(() => {
        if (tags.length > 0) {
            localStorage.setItem('th07_tags', JSON.stringify(tags));
        }
    }, [tags]);

    const addPost = (post: Post) => setPosts([post, ...posts]);

    const updatePost = (updatedPost: Post) => setPosts(posts.map(p => p.id === updatedPost.id ? updatedPost : p));

    const deletePost = (id: string) => setPosts(posts.filter(p => p.id !== id));

    const incrementView = (id: string) => {
        setPosts(prev => prev.map(p => p.id === id ? { ...p, viewCount: p.viewCount + 1 } : p));
    };

    const addTag = (tag: Tag) => setTags([...tags, tag]);

    const updateTag = (updatedTag: Tag) => setTags(tags.map(t => t.id === updatedTag.id ? updatedTag : t));

    const deleteTag = (id: string) => setTags(tags.filter(t => t.id !== id));

    return {
        posts, setPosts,
        tags, setTags,
        author,
        addPost, updatePost, deletePost, incrementView,
        addTag, updateTag, deleteTag
    };
}
