
import "../styles/Creator.css";

function Creator({ avatar, creator }) {
  return (
    <div className="creator">
      <img src={avatar} alt={creator} />

      <p>
        Creation of <span>{creator}</span>
      </p>
    </div>
  );
}

export default Creator;
