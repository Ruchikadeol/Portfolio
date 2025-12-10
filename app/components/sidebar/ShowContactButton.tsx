"use client"
import { FaChevronDown } from "react-icons/fa"

export default function ShowContactButton() {
    const handleShowContactClick = () =>{
        const sidebar : HTMLCollectionOf<Element> = document.getElementsByClassName("sidebar")
        if(sidebar[0].classList.contains("active")){
            sidebar[0].classList.remove("active")
        } else { sidebar[0].classList.add("active") }
    }
    return (
        <button onClick={handleShowContactClick} className="info_more-btn">
            <span>Show Contacts</span>
            <FaChevronDown className="md:hidden" />
        </button>
    );
}
