import { loremIpsum } from "lorem-ipsum";

export const getRandomInt = (max: number) => Math.floor(Math.random() * max);

export const generateMockedPosts = (rowCount: number) =>
    Array(rowCount)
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
