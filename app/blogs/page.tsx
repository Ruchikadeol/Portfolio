import BlogList from "./BlogList";
import { BLOGS } from "./blogsData";

export default function Blogs() {
  return (
    <article className="blog active" data-page="blog">
      <header>
        <h2 className="h2 article-title">Blog</h2>
      </header>

      <section className="blog-posts">
        <BlogList posts={BLOGS} />
      </section>
    </article>
  );
}
