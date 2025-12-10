import { IoMdPaperPlane } from "react-icons/io";

export default function Contact() {
    async function handleSubmit(formData : FormData) {
        "use server";

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify({
                access_key: process.env.WEB3_MAIL_ACCESS_KEY ?? "",
                name: formData.get('fullname'),
                email: formData.get('email'),
                message: formData.get('message'),
            }),
        });

        const result = await response.json();
        if (result.success) {
            console.log("Form submitted successfully:", result);
        } else {
            console.error("Form submission failed:", result);
        }
    }

    return (
        <article className="contact active">
            <header>
                <h2 className="h2 article-title">Contact</h2>
            </header>

            <section className="mapbox">
                <figure>
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54836.232441324425!2d76.77941777923537!3d30.73331481267895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390feeffc3db9d97%3A0xa290c77b5b9a36d4!2sChandigarh%2C%20India!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                        width="400"
                        height="300"
                        loading="lazy"
                    ></iframe>
                </figure>
            </section>

            <section className="contact-form">
                <h3 className="h3 form-title">Contact Form</h3>
                <form action={handleSubmit} className="form">
                    <div className="input-wrapper">
                        <input
                            autoFocus
                            required
                            name="fullname"
                            className="form-input"
                            placeholder="Full name"
                        />
                        <input
                            required
                            type="email"
                            name="email"
                            className="form-input"
                            placeholder="Email address"
                        />
                        <textarea
                            required
                            name="message"
                            className="form-input"
                            placeholder="Your Message"
                        ></textarea>

                        <button className="form-btn" type="submit">
                            <IoMdPaperPlane />
                            <span>Send Message</span>
                        </button>
                    </div>
                </form>
            </section>
        </article>
    );
}
