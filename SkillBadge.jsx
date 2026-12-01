
function SkillBadge({ skill, color = "#e3f2fd" }) {
  return (
    <span
      style={{
        backgroundColor: color,
        color: "#243b55",
        padding: "6px 10px",
        borderRadius: "15px",
        margin: "4px",
        display: "inline-block"
      }}
    >
      {skill}
    </span>
  );
}

export default SkillBadge;
