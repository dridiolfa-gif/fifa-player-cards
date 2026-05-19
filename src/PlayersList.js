import { Col, Container, Row } from "react-bootstrap";
import Player from "./Player";
import players from "./players";

function PlayersList() {
  return (
    <Container className="py-5">
      <section className="hero text-center text-lg-start">
        <p className="eyebrow">Ultimate Team</p>
        <h1>FIFA Player Cards</h1>
        <p className="subtitle">
          A colorful squad showcase powered by React and react-bootstrap.
        </p>
      </section>

      <Row xs={1} md={2} xl={4} className="g-4 mt-1" aria-label="Player cards">
        {players.map((player) => (
          <Col key={player.id}>
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default PlayersList;
