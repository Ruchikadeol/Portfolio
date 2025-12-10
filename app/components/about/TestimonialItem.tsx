import Link from "next/link"

const TestimonialItem = ({ index, avatar, name, text }) => {
    return (
        <li className="testimonials-item">
            <Link href={`/?skill=${index}`} className="content-card" scroll={false}>
                <figure className="testimonials-avatar-box">
                    <img src={avatar} alt={name} width="80" height="80" className="p-3" loading="lazy" />
                </figure>
    
                <h4 className="h4 testimonials-item-title">{name}</h4>
                <div className="testimonials-text">
                    <p>{text}</p>
                </div>
            </Link>
        </li>
    )
}

export default TestimonialItem