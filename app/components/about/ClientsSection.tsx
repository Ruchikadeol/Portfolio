interface ClientItemProps {
    index?: number
    icon: string
    title: string
    link: string
}

const ClientItem = ({ icon, title, link }: ClientItemProps) => (
    <li className="clients-item grayscale-0 md:grayscale hover:grayscale-0">
        <a href={link} target="_blank" className="space-y-2 flex flex-col items-center">
            <img src={icon} alt={`${title} icon`} className="w-16 h-16" loading="lazy" />
            <p className="text-white font-light text-sm">{title}</p>
        </a>
    </li>)


const ClientsSection = ({ clients }: { clients: ClientItemProps[] }) => (
    <section className="clients">
        <h3 className="h3 clients-title">Tech Experience</h3>
        <ul className="clients-list has-scrollbar">
            {clients.map((client, index) => (
                <ClientItem key={index} {...client} />
            ))}
        </ul>
    </section>
);

export default ClientsSection;
