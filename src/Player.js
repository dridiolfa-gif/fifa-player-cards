import Card from "react-bootstrap/Card";

function Player({ name, team, nationality, jerseyNumber, age, image }) {
  const cardStyle = {
    minHeight: "100%",
    padding: "20px",
    borderRadius: "28px",
    border: "1px solid rgba(148, 163, 184, 0.22)",
    background:
      "linear-gradient(180deg, rgba(15, 23, 42, 0.9), rgba(2, 6, 23, 0.94))",
    boxShadow: "0 24px 60px rgba(2, 6, 23, 0.35)",
    color: "#f8fafc",
  };

  const imageStyle = {
    display: "block",
    width: "min(100%, 190px)",
    height: "180px",
    margin: "8px auto 12px",
    objectFit: "cover",
    borderRadius: "18px",
    boxShadow: "0 18px 30px rgba(15, 23, 42, 0.45)",
  };

  const badgeStyle = {
    padding: "6px 12px",
    borderRadius: "999px",
    background: "rgba(103, 232, 249, 0.16)",
    color: "#67e8f9",
    fontWeight: 700,
    letterSpacing: "0.08em",
  };

  return (
    <Card className="player-card h-100 border-0 text-light" style={cardStyle}>
      <div className="card-top d-flex justify-content-between align-items-center mb-2">
        <span className="rating">{jerseyNumber}</span>
        <span className="position" style={badgeStyle}>
          {team}
        </span>
      </div>

      <Card.Img
        className="player-image"
        variant="top"
        src={image}
        alt={name}
        style={imageStyle}
      />

      <Card.Body className="px-0 pb-0">
        <Card.Title as="h2" className="mb-2 text-center">
          {name}
        </Card.Title>
        <Card.Subtitle className="mb-3 text-center club">
          {nationality}
        </Card.Subtitle>

        <dl className="stats mb-0">
          <div>
            <dt>Team</dt>
            <dd>{team}</dd>
          </div>
          <div>
            <dt>Nationality</dt>
            <dd>{nationality}</dd>
          </div>
          <div>
            <dt>Jersey</dt>
            <dd>{jerseyNumber}</dd>
          </div>
          <div>
            <dt>Age</dt>
            <dd>{age}</dd>
          </div>
        </dl>
      </Card.Body>
    </Card>
  );
}

Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown Nationality",
  jerseyNumber: 0,
  age: 0,
  image: "https://via.placeholder.com/400x400?text=Player",
};

export default Player;
