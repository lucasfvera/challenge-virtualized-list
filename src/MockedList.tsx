import { Post } from "./components/Post";
import { generateMockedPosts } from "./utils/utils";

export function MockedList() {
    const list = generateMockedPosts(5000);

    return (
        <div className="App">
            <div className="list">
                {list.map((item, idx) => (
                    <Post {...item} key={idx} />
                ))}
            </div>
        </div>
    );
}
