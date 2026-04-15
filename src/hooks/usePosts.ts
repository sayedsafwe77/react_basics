import { useEffect, useState } from "react";
import type { PostInterface } from "../types/basic";

function usePosts(){
    const [posts,setPosts]= useState<PostInterface[]>([]);
    const [page,setPage]= useState(0);
    useEffect(()=>{
        fetch(`https://dummyjson.com/posts?limit=10&skip=${page * 10}&select=title,body,tags`)
            .then(res => res.json())
            .then((data) => setPosts(data.posts));
    },[page]);

    return {posts,page,setPage};
}
export default usePosts;