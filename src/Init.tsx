import { useEffect, useState } from "react";
import Button from "./Button";
interface Post{
    id: number;
    title: string;
    body: string;
    tags: string[];
}
function Init(){
    const [count,setCount]=  useState(0);
    const [page,setPage]=  useState(0);
    const [posts,setPosts]=  useState<Post[]>([]);
    const [display,setDisplay]=  useState(false);
    const changeCount = () => {
        setCount(count + 1);
    };
    const displayParagraph = () => setDisplay(!display);
    console.log('running from outside useEffect');

    useEffect(()=>{
        fetch(`https://dummyjson.com/posts?limit=10&skip=${page * 10}&select=title,body,tags`)
            .then(res => res.json())
            .then((data) => setPosts(data.posts));
    },[page]);

    useEffect(()=>{
        console.log('count changed to: ',count);
    },[count]);
    console.log('page count is: ',page);
    
    const changePage =(e)=>{
        setPage(+e.target.id);
    }
    return (
        <>
            <h1>Welcome to the React App!</h1>
            {display && <p>This is the initial page of the application.</p>} 
            <p>The count is: {count}</p>
            <Button text="Count" handler={changeCount} />
            <Button text="Display" handler={displayParagraph} />
            <h2>Posts</h2>
            <section className="flex">
                {posts?.map((post) => (
                    <div key={post.id} className="flex-item">
                        <h3>{post?.title}</h3>
                        <p>{post?.body}</p>
                        <ul>
                            {post?.tags?.map(tag => <li key={tag}>{tag}</li>)}
                        </ul>
                    </div>
                ))}
            </section>
            <div className="pagination-links">
                <button className={page === 0 ? "pagination-link active" : "pagination-link"} onClick={changePage} id="0">1</button>
                <button className={page === 1 ? "pagination-link active" : "pagination-link"} onClick={changePage} id="1">2</button>
                <button className={page === 2 ? "pagination-link active" : "pagination-link"} onClick={changePage} id="2">3</button>
                <button className={page === 3 ? "pagination-link active" : "pagination-link"} onClick={changePage} id="3">4</button>
                <button className={page === 4 ? "pagination-link active" : "pagination-link"} onClick={changePage} id="4">5</button>
            </div>
        </>
    );
}
export default Init;