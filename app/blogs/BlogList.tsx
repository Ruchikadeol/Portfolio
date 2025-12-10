import BlogItem from "./BlogItem"
import { BlogPost } from "./types";

interface BlogListProps {
  posts: BlogPost[];
}

function BlogList({ posts } : BlogListProps) {

    return (
        <ul className="blog-posts-list">
            {posts.map((post, index) => <BlogItem key={index} post={post} /> )}
        </ul>
    );
}

export default BlogList;
