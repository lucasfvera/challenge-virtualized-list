import { useEffect, useState } from "react";
import type { Post as PostType } from "./types/Post";
import { Post } from "./components/Post";
import "./App.css";

function App() {
    const [posts, setPosts] = useState<PostType[]>([]);

    useEffect(() => {
        fetch("http://localhost:8080/posts").then(async (res) => {
            const resjson = await res.json();
            setPosts(resjson.data);
        });
    }, []);
    return (
        <>
            {posts.map((post) => (
                <Post key={post.id} {...post} />
            ))}
        </>
    );
}

export default App;
