const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema, GraphQLError } = require("graphql");

const app = express();

// ---------------- SCHEMA ----------------

const schema = buildSchema(`

  enum SeatClass {
    SLEEPER
    AC_3
    AC_2
  }

  type Train {
    id: ID!
    trainNumber: String!
    name: String!
    source: String!
    destination: String!
    availableSeats: Int!
  }

  type Passenger {
    id: ID!
    name: String!
    age: Int!
    bookings: [Booking]
  }

  type Booking {
    pnr: String!
    train: Train!
    passenger: Passenger!
    seatClass: SeatClass!
    status: String!
  }

  input BookingInput {
    trainId: ID!
    passengerId: ID!
    seatClass: SeatClass!
  }

  type Query {
    searchTrains(source: String!, destination: String!): [Train]
    bookingByPNR(pnr: String!): Booking
  }

  type Mutation {
    bookTicket(input: BookingInput!): Booking
    cancelTicket(pnr: String!): Booking
  }

`);

// ---------------- DATA ----------------

let trains = [
  {
    id: "1",
    trainNumber: "12301",
    name: "Rajdhani Express",
    source: "Delhi",
    destination: "Mumbai",
    availableSeats: 50
  },
  {
    id: "2",
    trainNumber: "12302",
    name: "Shatabdi Express",
    source: "Delhi",
    destination: "Lucknow",
    availableSeats: 30
  },
  {
    id: "3",
    trainNumber: "12303",
    name: "Duronto Express",
    source: "Delhi",
    destination: "Kolkata",
    availableSeats: 40
  }
];

let passengers = [
  {
    id: "101",
    name: "Rahul",
    age: 22
  },
  {
    id: "102",
    name: "Amit",
    age: 24
  },
  {
    id: "103",
    name: "Priya",
    age: 21
  }
];

let bookings = [];

// ---------------- HELPER FUNCTION ----------------

function generatePNR() {
  let pnr;

  do {
    pnr = String(Math.floor(1000000000 + Math.random() * 9000000000));
  } while (bookings.some(b => b.pnr === pnr));

  return pnr;
}

// ---------------- RESOLVERS ----------------

const root = {

  // Search trains by source and destination

  searchTrains: ({ source, destination }) => {

    return trains.filter(
      train =>
        train.source.toLowerCase() === source.toLowerCase() &&
        train.destination.toLowerCase() === destination.toLowerCase()
    );

  },

  // Find booking using PNR

  bookingByPNR: ({ pnr }) => {

    const booking = bookings.find(b => b.pnr === pnr);

    if (!booking) {
      throw new GraphQLError("Booking not found!");
    }

    return booking;
  },

  // Book ticket

  bookTicket: ({ input }) => {

    const { trainId, passengerId, seatClass } = input;

    const train = trains.find(t => t.id === trainId);

    const passenger = passengers.find(p => p.id === passengerId);

    // Validate train

    if (!train) {
      throw new GraphQLError("Train not found!");
    }

    // Validate passenger

    if (!passenger) {
      throw new GraphQLError("Passenger not found!");
    }

    // Check seat availability

    if (train.availableSeats <= 0) {
      throw new GraphQLError("No seats available!");
    }

    // Generate booking

    const booking = {
      pnr: generatePNR(),
      trainId,
      passengerId,
      seatClass,
      status: "CONFIRMED"
    };

    // Deduct available seat

    train.availableSeats--;

    // Save booking

    bookings.push(booking);

    return booking;
  },

  // Cancel ticket

  cancelTicket: ({ pnr }) => {

    const booking = bookings.find(b => b.pnr === pnr);

    if (!booking) {
      throw new GraphQLError("Booking not found!");
    }

    if (booking.status === "CANCELLED") {
      throw new GraphQLError("Ticket already cancelled!");
    }

    // Restore available seat

    const train = trains.find(t => t.id === booking.trainId);

    train.availableSeats++;

    // Update booking status

    booking.status = "CANCELLED";

    return booking;
  }

};

// ---------------- NESTED RESOLVERS ----------------

// Resolve train inside booking

root.Booking = {

  train: (booking) => {
    return trains.find(t => t.id === booking.trainId);
  },

  passenger: (booking) => {
    return passengers.find(p => p.id === booking.passengerId);
  }

};

// Resolve passenger booking list

root.Passenger = {

  bookings: (passenger) => {
    return bookings.filter(
      b => b.passengerId === passenger.id
    );
  }

};

// ---------------- EXPRESS SERVER ----------------

app.use(
  "/graphql",
  graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
  })
);

// ---------------- START SERVER ----------------

const PORT = 4000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/graphql`);
});