
import SkillList from "./SkillList";
import styles from "./ProfileCard.module.css";

function ProfileCard({
  name,
  role,
  level,
  isAvailable = true,
  skills = [],
  email,
  children,
  onContact
}) {
  return (
    <div className={`${styles.card} ${
      isAvailable ? styles.available : styles.unavailable
    }`}>

      <h2 className={styles.name}>{name}</h2>

      <p className={styles.role}>{role}</p>

      <p>Skill Level: {level}%</p>

      <div className={styles.levelBackground}>
        <div
          className={styles.levelBar}
          style={{ width: `${level}%` }}
        ></div>
      </div>

      <p className={styles.status}>
        {isAvailable ? "Available" : "Not available"}
      </p>

      <p>Email: {email}</p>

      <h3>Skills</h3>

      <SkillList skills={skills} />

      {children}

      <button
        className={styles.button}
        onClick={() => onContact(name)}
      >
        Contact
      </button>

    </div>
  );
}

export default ProfileCard;
