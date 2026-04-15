import { useState } from "react";
import Button from "./Button";
import usePosts from "./hooks/usePosts";
import Pagination from "./components/Pagination";
import Posts from "./components/Posts";

function Init(){
    const [count,setCount]=  useState(0);
    const [showButton,setShowButton]=  useState(true);
    const [display,setDisplay]=  useState(false);
    const {posts,page,setPage} = usePosts();
    const changeCount = () => {
        setCount(count + 1);
    };
    const displayParagraph = () => setDisplay(!display);
    
    const changePage =(e: React.MouseEvent<HTMLButtonElement>)=>{
        setPage(+(e.target as HTMLButtonElement).id);
    }
    return (
        <>
            <h1>Welcome to the React App!</h1>
            {display && <p>This is the initial page of the application.</p>} 
            <p>The count is: {count}</p>
            {showButton && <Button text="Count" handler={changeCount} />}
            <button onClick={() => setShowButton(!showButton)}>Unmount button</button>
            <Button text="Display" handler={displayParagraph} />
            <Posts posts={posts} />
            <Pagination page={page} handler={changePage} />
        </>
    );
}
export default Init;