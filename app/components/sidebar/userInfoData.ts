import { IoMailOutline } from "react-icons/io5";
import { HiOutlineDevicePhoneMobile } from "react-icons/hi2";
import { LiaBirthdayCakeSolid } from "react-icons/lia";
import { CiLocationOn } from "react-icons/ci";

import { RiTwitterXLine } from "react-icons/ri";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";

const userInfo = {
    name: "Ruchika Deol",
    title: "Software Developer",
    avatar: "/images/my-avatar.png",
    contacts: [
        { type: "Email", icon: IoMailOutline, value: "ruchikadeol123@gmail.com", link: "mailto:ruchikadeol123@gmail.com" },
        { type: "Phone", icon: HiOutlineDevicePhoneMobile, value: "+91-9878453108", link: "tel:+919878453108" },
        { type: "Birthday", icon: LiaBirthdayCakeSolid, value: "December 06, 2001", datetime: "2001-12-06" },
        { type: "Location", icon: CiLocationOn, value: "Chandigarh, India" },
    ],
    socials: [
        { icon: FaLinkedinIn, link: "https://in.linkedin.com/in/ruchikadeol" },
        { icon: RiTwitterXLine , link: "https://x.com/RuchikaDeol" },
        { icon: FaGithub, link: "https://github.com/ruchikadeol" },
    ],
};

export default userInfo;