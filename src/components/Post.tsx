import type { Post as PostProps } from "../types/Post";
import post from "./Post.module.css";

const Post = ({
    title,
    content,
    author,
    category,
    likes,
    views,
}: PostProps) => {
    return (
        <div className={post.post}>
            <h3 className="post-title">{title}</h3>
            <div className="post-meta">
                <span className="post-author">By {author.name}</span>
                <span className="post-category">{category}</span>
            </div>
            <p className="post-content">{content}</p>
            <div className="post-stats">
                <span className="post-likes">❤️ {likes} likes</span>
                <span className="post-views">👁️ {views} views</span>
            </div>
        </div>
    );
};

export { Post };
