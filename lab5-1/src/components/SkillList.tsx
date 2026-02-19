import type { Skill, SkillLevel } from "../types";

interface SkillListProps {
  skills: Skill[];
}

const levelBadge = (level: SkillLevel) => {
  const style: React.CSSProperties = {
    padding: "2px 8px",
    borderRadius: 12,
    marginLeft: 8,
    border: "1px solid #ccc",
    display: "inline-block",
    fontSize: 12,
  };

  if (level === "Beginner") return <span style={style}>Beginner</span>;
  if (level === "Intermediate") return <span style={style}>Intermediate</span>;
  return <span style={style}>Expert</span>;
};

const SkillList = ({ skills }: SkillListProps) => {
  return (
    <ul>
      {skills.map((skill) => (
        <li key={skill.id}>
          {skill.name} - {levelBadge(skill.level)}
        </li>
      ))}
    </ul>
  );
};

export default SkillList;
