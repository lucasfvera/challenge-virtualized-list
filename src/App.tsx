import { useState } from "react";
import "./App.css";
import { FetchedList } from "./FetchedList";
import { MockedList } from "./MockedList";

function App() {
    const [tab, setTab] = useState<"fetched" | "mocked">("fetched");

    return (
        <>
            <nav>
                <button onClick={() => setTab("fetched")}>Fetched posts</button>
                <button onClick={() => setTab("mocked")}>Mocked posts</button>
            </nav>
            <>
                {tab === "fetched" ? (
                    <FetchedList />
                ) : tab === "mocked" ? (
                    <MockedList />
                ) : null}
            </>
        </>
    );
}

export default App;
