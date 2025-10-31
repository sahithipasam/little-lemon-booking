import React, { useState } from "react";
import Header from "./components/Header";
import BookingForm from "./components/BookingForm";
import ConfirmedBooking from "./components/ConfirmedBooking";

const App = () => {
  const [confirmed, setConfirmed] = useState(false);
  return (
    <div>
      <Header />
      {!confirmed ? (
        <BookingForm onConfirm={() => setConfirmed(true)} />
      ) : (
        <ConfirmedBooking />
      )}
    </div>
  );
};

export default App;