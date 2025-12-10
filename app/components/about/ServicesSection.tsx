interface ServiceItemProps {
  icon: string,
  title: string
  text: string
}

const ServiceItem = ({ icon, title, text }: ServiceItemProps) => {
  return (
    <li className="service-item">
      <div className="service-icon-box">
        <img src={icon} alt={`${title} icon`} width="100" />
      </div>

      <div className="service-content-box">
        <h4 className="h4 service-item-title !normal-case">{title}</h4>
        <p className="service-item-text">{text}</p>
      </div>
    </li>
  );
};

const ServicesSection = ({ services } : { services : ServiceItemProps[] }) => (
  <section className="service">
    <h3 className="h3 service-title">What I'm currently doing</h3>
    <ul className="service-list">
      {services.map((service, index) => (
        <ServiceItem
          key={index}
          icon={service.icon}
          title={service.title}
          text={service.text}
        />
      ))}
    </ul>
  </section>
);

export default ServicesSection;
