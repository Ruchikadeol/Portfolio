function SkillItem({ name, level }) {
    return (
      <li className="skills-item">
        <div className="title-wrapper">
          <h5 className="h5">{name}</h5>
          <data value={level}>{level}%</data>
        </div>
        <div className="skill-progress-bg">
          <div
            className="skill-progress-fill"
            style={{ width: `${level}%` }}
          ></div>
        </div>
      </li>
    );
  }
  
  
export default function SkillList({ skills }) {
    return (
      <section className="skill">
        <h3 className="h3 skills-title">My skills</h3>
        <ul className="skills-list content-card">
          {skills.map((skill, index) => (
            <SkillItem key={index} {...skill} />
          ))}
        </ul>
      </section>
    );
  }