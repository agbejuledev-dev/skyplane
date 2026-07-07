import { useMemo, useState } from "react";
import "./App.css";

const flights = [
  {
    id: 1,
    airline: "SkyPlane",
    from: "London",
    to: "Stockholm",
    fromCode: "LHR",
    toCode: "ARN",
    depart: "08:45",
    arrive: "12:55",
    duration: "2h 10m",
    stops: "Direct",
    price: 320,
    rating: 4.8,
  },
  {
    id: 2,
    airline: "AirNord",
    from: "London",
    to: "Stockholm",
    fromCode: "LGW",
    toCode: "ARN",
    depart: "10:25",
    arrive: "14:55",
    duration: "2h 30m",
    stops: "Direct",
    price: 360,
    rating: 4.7,
  },
  {
    id: 3,
    airline: "FlyVista",
    from: "London",
    to: "Stockholm",
    fromCode: "STN",
    toCode: "BMA",
    depart: "13:20",
    arrive: "17:45",
    duration: "2h 25m",
    stops: "Direct",
    price: 285,
    rating: 4.6,
  },
  {
    id: 4,
    airline: "JetCloud",
    from: "London",
    to: "Stockholm",
    fromCode: "LHR",
    toCode: "ARN",
    depart: "18:15",
    arrive: "22:55",
    duration: "2h 40m",
    stops: "1 Stop",
    price: 250,
    rating: 4.5,
  },
];

const popularRoutes = [
  {
    city: "Paris",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80",
  },
  {
    city: "Dubai",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80",
  },
  {
    city: "New York",
    image:
      "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=900&q=80",
  },
  {
    city: "Tokyo",
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=80",
  },
];

const extras = [
  {
    id: "priority",
    title: "Priority Boarding",
    price: 20,
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "baggage",
    title: "Extra Large Baggage",
    price: 35,
    image:
      "https://images.unsplash.com/photo-1553531384-397c80973a0b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "meal",
    title: "In-flight Meal",
    price: 18,
    image:
      "https://images.unsplash.com/photo-1565895405138-6c3a1555da6a?auto=format&fit=crop&w=900&q=80",
  },
];

const seats = ["1A", "1B", "1C", "2A", "2B", "2C", "3A", "3B", "3C"];

function App() {
  const [step, setStep] = useState("home");
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [tripType, setTripType] = useState("Return");
  const [sortBy, setSortBy] = useState("recommended");
  const [selectedSeat, setSelectedSeat] = useState("2B");
  const [selectedExtras, setSelectedExtras] = useState(["baggage"]);
  const [authMode, setAuthMode] = useState("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [authData, setAuthData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [passenger, setPassenger] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const [payment, setPayment] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    method: "card",
  });

  const sortedFlights = useMemo(() => {
    const list = [...flights];

    if (sortBy === "cheapest") {
      return list.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "fastest") {
      return list.sort((a, b) => a.duration.localeCompare(b.duration));
    }

    return list.sort((a, b) => b.rating - a.rating);
  }, [sortBy]);

  const activeFlight = selectedFlight || flights[0];

  const extrasTotal = selectedExtras.reduce((total, id) => {
    const item = extras.find((extra) => extra.id === id);
    return total + (item ? item.price : 0);
  }, 0);

  const taxes = 42;
  const total = activeFlight.price + extrasTotal + taxes;

  const toggleExtra = (id) => {
    setSelectedExtras((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const selectFlight = (flight) => {
    setSelectedFlight(flight);

    if (!isLoggedIn) {
      setStep("auth");
      return;
    }

    setStep("passenger");
  };

  const handlePassengerChange = (event) => {
    const { name, value } = event.target;

    setPassenger((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleAuthChange = (event) => {
    const { name, value } = event.target;

    setAuthData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handlePaymentChange = (event) => {
    const { name, value } = event.target;

    setPayment((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleAuthSubmit = (event) => {
    event.preventDefault();
    setIsLoggedIn(true);
    setStep("passenger");
  };

  return (
    <main className="app">
      <nav className="navbar">
        <button className="brand" onClick={() => setStep("home")}>
          Sky<span>Plane</span>
        </button>

        <div className="nav-links">
          <button onClick={() => setStep("home")}>Home</button>
          <button onClick={() => setStep("flights")}>Find Flights</button>
          <button onClick={() => setStep("extras")}>Services</button>
          <button onClick={() => setStep("summary")}>My Booking</button>
        </div>

        <div className="nav-actions">
          {isLoggedIn ? (
            <button className="account-pill">
              Hi, {authData.fullName || "Tobi"}
            </button>
          ) : (
            <button
              className="login-btn"
              onClick={() => {
                setAuthMode("login");
                setStep("auth");
              }}
            >
              Login
            </button>
          )}

          <button className="nav-cta" onClick={() => setStep("flights")}>
            Book Now
          </button>
        </div>
      </nav>

      {step === "home" && (
        <>
          <section className="hero">
            <div className="hero-overlay">
              <p className="eyebrow">Premium Flight Booking</p>
              <h1>Best deals are waiting for you.</h1>
              <p>
                Search, compare, and book beautiful flight experiences with a
                clean interactive booking flow.
              </p>

              <div className="search-card">
                <div className="trip-tabs">
                  {["Return", "One Way", "Multi City"].map((type) => (
                    <button
                      key={type}
                      className={tripType === type ? "active" : ""}
                      onClick={() => setTripType(type)}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <div className="search-grid">
                  <label>
                    From
                    <input value="London" readOnly />
                  </label>

                  <label>
                    To
                    <input value="Stockholm" readOnly />
                  </label>

                  <label>
                    Departure
                    <input value="18 Jul 2026" readOnly />
                  </label>

                  <label>
                    Passengers
                    <input value="1 Adult" readOnly />
                  </label>

                  <button onClick={() => setStep("flights")}>
                    Search Flights
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <p className="eyebrow">Popular Routes</p>
              <h2>Explore beautiful destinations across the world.</h2>
            </div>

            <div className="route-grid">
              {popularRoutes.map((route) => (
                <article className="route-card" key={route.city}>
                  <img src={route.image} alt={route.city} />
                  <div>
                    <h3>{route.city}</h3>
                    <p>Flights from $250</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="features">
            <div>
              <span>01</span>
              <h3>Flexible Booking</h3>
              <p>Change plans easily with flexible flight options.</p>
            </div>

            <div>
              <span>02</span>
              <h3>Secure Payment</h3>
              <p>Checkout confidently with protected payment flow.</p>
            </div>

            <div>
              <span>03</span>
              <h3>Smart Deals</h3>
              <p>Compare flight prices and pick the best value.</p>
            </div>
          </section>
        </>
      )}

      {step === "auth" && (
        <section className="auth-page">
          <div className="auth-visual">
            <p className="eyebrow">Member Access</p>
            <h1>Book faster with your SkyPlane account.</h1>
            <p>
              Save passenger details, manage bookings, track payments, and enjoy
              a smoother flight reservation experience.
            </p>

            <div className="auth-benefits">
              <div>
                <span>✓</span>
                Faster checkout
              </div>
              <div>
                <span>✓</span>
                Saved passenger profile
              </div>
              <div>
                <span>✓</span>
                Easy booking history
              </div>
            </div>
          </div>

          <div className="auth-card">
            <div className="auth-tabs">
              <button
                className={authMode === "login" ? "active" : ""}
                onClick={() => setAuthMode("login")}
              >
                Login
              </button>

              <button
                className={authMode === "register" ? "active" : ""}
                onClick={() => setAuthMode("register")}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleAuthSubmit}>
              <p className="eyebrow">
                {authMode === "login" ? "Welcome Back" : "Create Account"}
              </p>

              <h2>{authMode === "login" ? "Login to continue" : "Register now"}</h2>

              {authMode === "register" && (
                <label>
                  Full Name
                  <input
                    name="fullName"
                    value={authData.fullName}
                    onChange={handleAuthChange}
                    placeholder="Oluwatobiloba Agbejule"
                    required
                  />
                </label>
              )}

              <label>
                Email Address
                <input
                  type="email"
                  name="email"
                  value={authData.email}
                  onChange={handleAuthChange}
                  placeholder="hello@email.com"
                  required
                />
              </label>

              <label>
                Password
                <input
                  type="password"
                  name="password"
                  value={authData.password}
                  onChange={handleAuthChange}
                  placeholder="Enter password"
                  required
                />
              </label>

              <button className="primary-btn" type="submit">
                {authMode === "login" ? "Login" : "Create Account"}
              </button>

              <p className="auth-switch">
                {authMode === "login"
                  ? "Don't have an account?"
                  : "Already have an account?"}{" "}
                <button
                  type="button"
                  onClick={() =>
                    setAuthMode(authMode === "login" ? "register" : "login")
                  }
                >
                  {authMode === "login" ? "Register" : "Login"}
                </button>
              </p>
            </form>
          </div>
        </section>
      )}

      {step === "flights" && (
        <section className="booking-layout">
          <aside className="filter-panel">
            <p className="eyebrow">Filters</p>
            <h2>Find your best flight</h2>

            <label>
              Sort by
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="recommended">Recommended</option>
                <option value="cheapest">Cheapest</option>
                <option value="fastest">Fastest</option>
              </select>
            </label>

            <div className="filter-box">
              <h4>Stops</h4>
              <p>Direct flights and selected low-stop options.</p>
            </div>

            <div className="filter-box">
              <h4>Budget</h4>
              <p>$250 — $500</p>
            </div>
          </aside>

          <section className="flight-results">
            <div className="result-heading">
              <div>
                <p className="eyebrow">Available Flights</p>
                <h2>London to Stockholm</h2>
              </div>

              <span>{sortedFlights.length} flights found</span>
            </div>

            <div className="flight-list">
              {sortedFlights.map((flight) => (
                <article className="flight-card" key={flight.id}>
                  <div className="airline">
                    <div className="airline-icon">✈</div>
                    <div>
                      <h3>{flight.airline}</h3>
                      <p>{flight.stops}</p>
                    </div>
                  </div>

                  <div className="flight-time">
                    <div>
                      <strong>{flight.depart}</strong>
                      <span>{flight.fromCode}</span>
                    </div>

                    <div className="flight-line">
                      <span>{flight.duration}</span>
                    </div>

                    <div>
                      <strong>{flight.arrive}</strong>
                      <span>{flight.toCode}</span>
                    </div>
                  </div>

                  <div className="flight-price">
                    <span>from</span>
                    <strong>${flight.price}</strong>
                    <button onClick={() => selectFlight(flight)}>
                      Select Flight
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </section>
      )}

      {step === "passenger" && (
        <section className="form-page">
          <div className="form-card">
            <p className="eyebrow">Passenger Details</p>
            <h2>Enter passenger information</h2>

            <div className="form-grid">
              <label>
                First Name
                <input
                  name="firstName"
                  value={passenger.firstName}
                  onChange={handlePassengerChange}
                  placeholder="Tobi"
                />
              </label>

              <label>
                Last Name
                <input
                  name="lastName"
                  value={passenger.lastName}
                  onChange={handlePassengerChange}
                  placeholder="Agbejule"
                />
              </label>

              <label>
                Email Address
                <input
                  name="email"
                  value={passenger.email}
                  onChange={handlePassengerChange}
                  placeholder="hello@email.com"
                />
              </label>

              <label>
                Phone Number
                <input
                  name="phone"
                  value={passenger.phone}
                  onChange={handlePassengerChange}
                  placeholder="+234 800 000 0000"
                />
              </label>
            </div>

            <button className="primary-btn" onClick={() => setStep("extras")}>
              Continue
            </button>
          </div>

          <BookingMiniCard flight={activeFlight} />
        </section>
      )}

      {step === "extras" && (
        <section className="extras-page">
          <div className="section-heading">
            <p className="eyebrow">Customize Trip</p>
            <h2>Choose your seat and add travel extras.</h2>
          </div>

          <div className="extras-layout">
            <div className="seat-card">
              <h3>Select Seat</h3>

              <div className="seat-map">
                {seats.map((seat) => (
                  <button
                    key={seat}
                    className={selectedSeat === seat ? "selected" : ""}
                    onClick={() => setSelectedSeat(seat)}
                  >
                    {seat}
                  </button>
                ))}
              </div>
            </div>

            <div className="extra-list">
              {extras.map((extra) => (
                <article className="extra-card" key={extra.id}>
                  <img src={extra.image} alt={extra.title} />

                  <div>
                    <h3>{extra.title}</h3>
                    <p>Add comfort to your journey.</p>
                    <strong>${extra.price}</strong>
                  </div>

                  <button
                    className={
                      selectedExtras.includes(extra.id) ? "selected" : ""
                    }
                    onClick={() => toggleExtra(extra.id)}
                  >
                    {selectedExtras.includes(extra.id) ? "Added" : "Add"}
                  </button>
                </article>
              ))}
            </div>
          </div>

          <div className="page-actions">
            <button className="secondary-btn" onClick={() => setStep("flights")}>
              Back
            </button>

            <button className="primary-btn" onClick={() => setStep("summary")}>
              Continue to Summary
            </button>
          </div>
        </section>
      )}

      {step === "summary" && (
        <section className="summary-page">
          <div className="summary-card">
            <p className="eyebrow">Trip Summary</p>
            <h2>London to Stockholm</h2>

            <div className="summary-flight">
              <div>
                <strong>{activeFlight.depart}</strong>
                <span>{activeFlight.fromCode}</span>
              </div>

              <div className="flight-line">
                <span>{activeFlight.duration}</span>
              </div>

              <div>
                <strong>{activeFlight.arrive}</strong>
                <span>{activeFlight.toCode}</span>
              </div>
            </div>

            <div className="summary-grid">
              <div>
                <span>Passenger</span>
                <strong>
                  {passenger.firstName || "Guest"} {passenger.lastName}
                </strong>
              </div>

              <div>
                <span>Seat</span>
                <strong>{selectedSeat}</strong>
              </div>

              <div>
                <span>Airline</span>
                <strong>{activeFlight.airline}</strong>
              </div>

              <div>
                <span>Trip Type</span>
                <strong>{tripType}</strong>
              </div>
            </div>
          </div>

          <div className="payment-card">
            <h3>Price Details</h3>

            <div>
              <span>Flight</span>
              <strong>${activeFlight.price}</strong>
            </div>

            <div>
              <span>Extras</span>
              <strong>${extrasTotal}</strong>
            </div>

            <div>
              <span>Taxes</span>
              <strong>${taxes}</strong>
            </div>

            <div className="total">
              <span>Total</span>
              <strong>${total}</strong>
            </div>

            <button onClick={() => setStep("payment")}>Proceed to Payment</button>
          </div>
        </section>
      )}

      {step === "payment" && (
        <section className="payment-page">
          <div className="checkout-card">
            <p className="eyebrow">Secure Payment</p>
            <h2>Complete your booking payment</h2>

            <div className="payment-methods">
              <button
                className={payment.method === "card" ? "active" : ""}
                onClick={() =>
                  setPayment((current) => ({ ...current, method: "card" }))
                }
              >
                Card
              </button>

              <button
                className={payment.method === "paypal" ? "active" : ""}
                onClick={() =>
                  setPayment((current) => ({ ...current, method: "paypal" }))
                }
              >
                PayPal
              </button>

              <button
                className={payment.method === "bank" ? "active" : ""}
                onClick={() =>
                  setPayment((current) => ({ ...current, method: "bank" }))
                }
              >
                Bank
              </button>
            </div>

            {payment.method === "card" && (
              <div className="card-form">
                <label>
                  Name on Card
                  <input
                    name="cardName"
                    value={payment.cardName}
                    onChange={handlePaymentChange}
                    placeholder="Oluwatobiloba Agbejule"
                  />
                </label>

                <label>
                  Card Number
                  <input
                    name="cardNumber"
                    value={payment.cardNumber}
                    onChange={handlePaymentChange}
                    placeholder="1234 5678 9012 3456"
                    maxLength="19"
                  />
                </label>

                <div className="card-row">
                  <label>
                    Expiry Date
                    <input
                      name="expiry"
                      value={payment.expiry}
                      onChange={handlePaymentChange}
                      placeholder="08/29"
                      maxLength="5"
                    />
                  </label>

                  <label>
                    CVV
                    <input
                      name="cvv"
                      value={payment.cvv}
                      onChange={handlePaymentChange}
                      placeholder="123"
                      maxLength="4"
                    />
                  </label>
                </div>
              </div>
            )}

            {payment.method === "paypal" && (
              <div className="payment-note">
                <h3>PayPal Checkout</h3>
                <p>
                  You will be redirected to PayPal to complete this booking
                  securely.
                </p>
              </div>
            )}

            {payment.method === "bank" && (
              <div className="payment-note">
                <h3>Bank Transfer</h3>
                <p>
                  Transfer payment to SkyPlane Travels. Your ticket will be
                  confirmed after payment verification.
                </p>
              </div>
            )}

            <div className="page-actions payment-actions">
              <button
                className="secondary-btn"
                onClick={() => setStep("summary")}
              >
                Back
              </button>

              <button className="primary-btn" onClick={() => setStep("success")}>
                Pay ${total}
              </button>
            </div>
          </div>

          <div className="payment-summary-card">
            <h3>Booking Summary</h3>

            <div className="ticket-mini">
              <div>
                <span>Route</span>
                <strong>London → Stockholm</strong>
              </div>

              <div>
                <span>Flight</span>
                <strong>{activeFlight.airline}</strong>
              </div>

              <div>
                <span>Seat</span>
                <strong>{selectedSeat}</strong>
              </div>

              <div>
                <span>Total</span>
                <strong>${total}</strong>
              </div>
            </div>

            <div className="secure-box">
              <span>🔒</span>
              <p>Your payment information is encrypted and secure.</p>
            </div>
          </div>
        </section>
      )}

      {step === "success" && (
        <section className="success-page">
          <div className="success-card">
            <div className="success-icon">✓</div>
            <p className="eyebrow">Booking Confirmed</p>
            <h1>Your trip from London to Stockholm has been confirmed.</h1>
            <p>
              Payment received successfully. Your digital ticket and booking
              receipt have been prepared. This interactive flow is ready for
              your portfolio showcase.
            </p>

            <button onClick={() => setStep("home")}>Back to Home</button>
          </div>
        </section>
      )}

      <footer className="footer">
        <div>
          <button className="brand" onClick={() => setStep("home")}>
            Sky<span>Plane</span>
          </button>
          <p>
            A premium interactive flight booking experience built for modern
            travelers.
          </p>
        </div>

        <div>
          <h4>Pages</h4>
          <button onClick={() => setStep("home")}>Home</button>
          <button onClick={() => setStep("flights")}>Flights</button>
          <button onClick={() => setStep("summary")}>Booking</button>
        </div>

        <div>
          <h4>Account</h4>
          <button
            onClick={() => {
              setAuthMode("login");
              setStep("auth");
            }}
          >
            Login
          </button>
          <button
            onClick={() => {
              setAuthMode("register");
              setStep("auth");
            }}
          >
            Register
          </button>
        </div>

        <div>
          <h4>Contact</h4>
          <a href="mailto:hello@skyplane.com">hello@skyplane.com</a>
          <a href="tel:+1234567890">+1 234 567 890</a>
        </div>
      </footer>
    </main>
  );
}

function BookingMiniCard({ flight }) {
  return (
    <aside className="mini-card">
      <p className="eyebrow">Selected Flight</p>
      <h3>{flight.airline}</h3>

      <div className="summary-flight">
        <div>
          <strong>{flight.depart}</strong>
          <span>{flight.fromCode}</span>
        </div>

        <div className="flight-line">
          <span>{flight.duration}</span>
        </div>

        <div>
          <strong>{flight.arrive}</strong>
          <span>{flight.toCode}</span>
        </div>
      </div>

      <div className="mini-price">
        <span>Price</span>
        <strong>${flight.price}</strong>
      </div>
    </aside>
  );
}

export default App;