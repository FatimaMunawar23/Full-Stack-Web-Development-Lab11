
import SkillBadge from "./SkillBadge";

function SkillList({ skills = [] }) {
  if (skills.length === 0) {
    return <p>No skills listed</p>;
  }

  return (
    <div>
      {skills.map((skill, index) => (
        <SkillBadge key={index} skill={skill} />
      ))}
    </div>
  );
}

export default SkillList;
