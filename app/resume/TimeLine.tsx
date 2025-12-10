import { IconType } from "react-icons"

type TimelineItemProps = {
    key?: number
    title: string
    AdditonalInfo?: string
    date: string
    description: string
}

type TimelineProps = {
  Icon : IconType
  title : string
  items : Array<TimelineItemProps>
}

function TimelineItem({ title, date, AdditonalInfo, description } : TimelineItemProps) {
  return (
    <li className="timeline-item">
      <h4 className="h4 timeline-item-title">{title}</h4>
      {AdditonalInfo && <h5 className="h5 timeline-item-info">{AdditonalInfo}</h5>}
      <span>{date}</span>
      <p className="timeline-text">{description}</p>
    </li>
  );
}

export default function Timeline({ Icon, title, items } : TimelineProps) {
  return (
    <section className="timeline">
      <div className="title-wrapper">
        <div className="icon-box">
          <Icon />
        </div>
        <h3 className="h3">{title}</h3>
      </div>
      <ol className="timeline-list">
        {items.map((item, index) => (
          <TimelineItem key={index} {...item} />
        ))}
      </ol>
    </section>
  );
}

