import type { PostInterface } from "../types/basic";

function Post({post}: {post: PostInterface}){
    console.log('post rendered');
    
    return (
        <>
            <div key={post.id} className="flex-item">
                <h3>{post?.title}</h3>
                <p>{post?.body}</p>
                <ul>
                    {post?.tags?.map(tag => <li key={tag}>{tag}</li>)}
                </ul>
            </div>
        </>
    )
}
export default Post;