import Link from "next/link"
import Image from "next/image";
import ShowContactButton from "./ShowContactButton";

import userInfo from "./userInfoData"

export function SideBar() {
  const { name, title, avatar, contacts, socials } = userInfo;

  return (
    <aside className="sidebar">
      <div className="sidebar-info">
        <figure className="avatar-box">
          <Image src={avatar} alt={name} width="80" height="80" unoptimized priority />
        </figure>

        <div className="info-content">
          <h1 className="name" title={name}>{name}</h1>
          <p className="title">{title}</p>
        </div>

        <ShowContactButton />
      </div>

      <div className="sidebar-info_more">
        <div className="separator"></div>
        <ul className="contacts-list">
          {contacts.map((contact, index) => (
            <li className="contact-item" key={index}>
              <div className="icon-box">
                <contact.icon />
              </div>
              <div className="contact-info">
                <p className="contact-title">{contact.type}</p>
                {contact.link ? (
                  <Link href={contact.link} className="contact-link">
                    {contact.value}
                  </Link>
                ) : contact.datetime ? (
                  <time dateTime={contact.datetime}>{contact.value}</time>
                ) : contact.type === "Location" ? 
                  <address>{contact.value}</address>
                
                : (
                  <p>{contact.value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="separator"></div>
        <ul className="social-list">
          {socials.map((social, index) => (
            <li className="social-item" key={index}>
              <a href={social.link} className="social-link">
                <social.icon />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}


