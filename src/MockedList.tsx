import { loremIpsum } from "lorem-ipsum";
import { Post } from "./components/Post";

function getRandomInt(max: number) {
    return Math.floor(Math.random() * max);
}

export function MockedList() {
    const rowCount = 5000;
    const list = Array(rowCount)
        .fill("")
        .map((_, idx) => {
            return {
                id: idx,
                author: {
                    id: loremIpsum({ count: 1, units: "word" }) + "-" + idx,
                    name: loremIpsum({ count: 2, units: "word" }),
                    email:
                        loremIpsum({ count: 1, units: "word" }) +
                        "@" +
                        loremIpsum({ count: 1, units: "word" }) +
                        ".com",
                    avatar: loremIpsum({ count: 1, units: "word" }),
                },
                views: getRandomInt(10000),
                likes: getRandomInt(500),
                image: "http://via.placeholder.com/40",
                title: loremIpsum({
                    count: 1,
                    units: "sentences",
                    sentenceLowerBound: 3,
                    sentenceUpperBound: 5,
                }),
                content: loremIpsum({
                    count: 1,
                    units: "sentences",
                    sentenceLowerBound: 16,
                    sentenceUpperBound: 50,
                }),
                category: loremIpsum({
                    count: 1,
                    units: "word",
                    words: [
                        "Technology",
                        "Science",
                        "Health",
                        "Business",
                        "Politics",
                        "Entertainment",
                        "Sports",
                        "Education",
                        "Travel",
                        "Food",
                    ],
                }),
            };
        });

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
