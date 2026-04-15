import type { PostInterface } from "../types/basic";
import Post from "./Post";

function Posts({posts}:{posts: PostInterface[]}){
    return (
        <>
            <h2>Posts</h2>
            <section className="flex">
                {posts?.map((post) => <Post post={post} />)}
            </section>
        </>
    )
}
export default Posts;