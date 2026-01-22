import { useParams, useNavigate } from "react-router-dom";
import { Container, Card, Form, Button } from "react-bootstrap";
import { useState } from "react";
import hotels from "../data/hotels.json";
import { getCurrentUser } from "../services/authService";

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const hotel = hotels.find(h => h.id === Number(id));
  const user = getCurrentUser();

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

  const handleBooking = (e) => {
    e.preventDefault();
     if (checkOut <= checkIn) {
    alert("Check-out must be after check-in");
    return;
  }

    const booking = {
      bookingId: Date.now(),
      userId: user.id,
      hotelId: hotel.id,
      hotelName: hotel.name,
      checkIn,
      checkOut,
      guests
    };

    const existingBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    existingBookings.push(booking);
    localStorage.setItem("bookings", JSON.stringify(existingBookings));

    navigate("/confirmation", { state: booking });
  };

  return (
    <Container className="py-5">
      <Card className="shadow-sm border-0 rounded-4 p-4 mx-auto" style={{ maxWidth: "500px" }}>
        <h3 className="fw-bold mb-3">Book {hotel.name}</h3>

        <Form onSubmit={handleBooking}>
          <Form.Group className="mb-3">
            <Form.Label>Check-in</Form.Label>
            <Form.Control
              type="date"
              required
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Check-out</Form.Label>
            <Form.Control
              type="date"
              required
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Guests</Form.Label>
            <Form.Select onChange={(e) => setGuests(e.target.value)}>
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4</option>
            </Form.Select>
          </Form.Group>

          <Button type="submit" variant="primary" className="w-100 rounded-pill">
            Confirm Booking
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default Booking;
