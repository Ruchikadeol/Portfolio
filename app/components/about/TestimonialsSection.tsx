import TestimonialItem from "./TestimonialItem";

const TestimonialsSection = ({ testimonials }) => (
    <section className="testimonials">
        <h3 className="h3 testimonials-title">Soft Skills</h3>
        <ul className="testimonials-list has-scrollbar">
            {testimonials.map((testimonial, index) => (
                <TestimonialItem key={index} index={index} {...testimonial} />
            ))}
        </ul>
    </section>
);

export default TestimonialsSection;
