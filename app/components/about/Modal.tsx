import Link from "next/link"
import {SOFT_SKILLS} from "./data"
import { IoMdClose } from "react-icons/io"

const Modal = ({currentTestimonyIndex} : {currentTestimonyIndex: number | null}) => {
    if(currentTestimonyIndex === undefined || currentTestimonyIndex === null)
        return null

    const { avatar, name, text } = SOFT_SKILLS[currentTestimonyIndex]

    return (
        <div className={`modal-container ${currentTestimonyIndex ? " active" : ""}`}>
            <Link href={"/"} scroll={false} className={`overlay ${currentTestimonyIndex ? " active" : ""}`}></Link>
            <section className="testimonials-modal">
                <Link href={"/"} scroll={false} className="modal-close-btn">
                    <IoMdClose />
                </Link>
                
                <div className="modal-img-wrapper">
                    <figure className="modal-avatar-box">
                        <img src={avatar} alt={name} width="80" height="80" className="p-3" />
                    </figure>
                    {/* <img src="/icons/icon-quote.svg" alt="quote icon" /> */}
                </div>
                <div className="modal-content">
                    <h4 className="h3 modal-title">{name}</h4>
                    {/* <time dateTime="2021-06-14">14 June, 2021</time> */}
                    <div>
                        <p>{text}</p>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Modal;
