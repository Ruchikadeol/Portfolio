import Image from "next/image"
import { BlogPost } from "./types";

interface BlogItemProps { post: BlogPost }

export default function BlogItem({ post }: BlogItemProps) {
    const { imgSrc, altText, category, date, title, description, link } = post

    return (
        <li className="blog-post-item">
            <a href={link} target="_blank">
                <figure className="blog-banner-box relative">
                    <Image src={imgSrc} alt={altText} fill fetchPriority="auto" />
                </figure>
                <div className="blog-content">
                    <div className="blog-meta">
                        <p className="blog-category">{category}</p>
                        <span className="dot"></span>
                        <time dateTime={date}>{new Date(date).toLocaleDateString()}</time>
                    </div>
                    <h3 className="h3 blog-item-title">{title}</h3>
                    <p className="blog-text">{description}</p>
                </div>
            </a>
        </li>
    )
}