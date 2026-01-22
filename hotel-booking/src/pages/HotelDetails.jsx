import { useParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import hotels from "../data/hotels.json";

const HotelDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const hotel = hotels.find(h => h.id === Number(id));

  if (!hotel) {
    return (
      <Container className="py-5">
        <h3>Hotel not found</h3>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      {/* Image Banner */}
      <Card className="border-0 mb-4">
        <Card.Img
          src={hotel.image}
          style={{ height: "400px", objectFit: "cover" }}
          className="rounded-4"
        />
      </Card>

      <Row>
        {/* Left Section */}
        <Col md={8}>
          <h2 className="fw-bold">{hotel.name}</h2>

          <p className="text-muted">
            {hotel.location} • ⭐ {hotel.rating}
          </p>

          <p>{hotel.description}</p>

          <h5 className="fw-bold mt-4">Amenities</h5>
          <div className="d-flex flex-wrap gap-2">
            {hotel.amenities.map((amenity, index) => (
              <Badge bg="secondary" key={index}>
                {amenity}
              </Badge>
            ))}
          </div>
        </Col>

        {/* Right Section */}
        <Col md={4}>
          <Card className="shadow-sm border-0 rounded-4 p-3">
            <h4 className="fw-bold">₹ {hotel.price}</h4>
            <p className="text-muted">per night</p>

            <Button
              variant="primary"
              className="w-100 rounded-pill"
              onClick={() => navigate(`/booking/${hotel.id}`)}
            >
              Book Now
            </Button>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default HotelDetails;
