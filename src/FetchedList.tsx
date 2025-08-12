import { useEffect, useState } from "react";
import type { Post as PostType } from "./types/Post";
import { Post } from "./components/Post";
import type { Error } from "./types/Error";

export function FetchedList() {
    const [posts, setPosts] = useState<PostType[]>([]);
    const [error, setError] = useState<Error>({
        hasError: false,
        errorMsg: "",
    });

    useEffect(() => {
        fetch("http://localhost:8080/posts")
            .then(async (res) => {
                const resjson = await res.json();
                setPosts(resjson.data);
            })
            .catch((e) => {
                console.error(e);
                setError({ hasError: true, errorMsg: "Failed to fetch" });
            });
    }, []);

    if (error.hasError)
        return (
            <div>
                <h1>Ups! Something Failed</h1>
                <p>{error.errorMsg}</p>
            </div>
        );
    return (
        <>
            {posts.map((post) => (
                <Post key={post.id} {...post} />
            ))}
        </>
    );
}
