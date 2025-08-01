export interface Post {
    id: string | number;
    title: string;
    content: string;
    author: {
        name: string;
    };
    category: string;
    likes: number;
    views: number;
}
