import { Container, Card, Button } from "react-bootstrap";
import { getCurrentUser } from "../services/authService";
import hotels from "../data/hotels.json";

const MyBookings = () => {
  const user = getCurrentUser();
  const bookings =
    JSON.parse(localStorage.getItem("bookings")) || [];

  const userBookings = bookings.filter(
    b => b.userId === user.id
  );

  return (
    <Container className="py-4">
      <h2 className="fw-bold mb-4">My Bookings</h2>

      {userBookings.length === 0 ? (
        <Card className="p-4 text-center border-0 shadow-sm">
          <p className="mb-2">No bookings yet</p>
          <Button variant="primary" href="/">
            Explore Hotels
          </Button>
        </Card>
      ) : (
        userBookings.map(booking => {
          const hotel = hotels.find(
            h => h.id === booking.hotelId
          );

          return (
            <Card
              key={booking.bookingId}
              className="mb-3 shadow-sm border-0 rounded-4"
            >
              <Card.Body>
                <h5 className="fw-bold">{hotel.name}</h5>
                <p className="mb-1">
                  {booking.checkIn} → {booking.checkOut}
                </p>
                <p className="text-muted">
                  Guests: {booking.guests}
                </p>
              </Card.Body>
            </Card>
          );
        })
      )}
    </Container>
  );
};

export default MyBookings;
