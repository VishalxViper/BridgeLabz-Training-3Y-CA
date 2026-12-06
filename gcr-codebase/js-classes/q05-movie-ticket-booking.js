// Q5: Movie Ticket Booking (Objects + RegExp)
const nameRegex = /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/;
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const seatsRegex = /^(?:[1-9]|10)$/; // 1 to 10 only

function bookMovieTicket(name, email, seatsInput) {
  const cleanName = String(name).trim();
  const cleanEmail = String(email).trim();
  const cleanSeats = String(seatsInput).trim();

  const errors = [];
  if (!nameRegex.test(cleanName)) {
    errors.push("Name must contain alphabets only.");
  }
  if (!emailRegex.test(cleanEmail)) {
    errors.push("Please enter a valid email address.");
  }
  if (!seatsRegex.test(cleanSeats)) {
    errors.push("Seats must be a number between 1 and 10.");
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  // Store validated booking info in an object { name, email, seats }
  const booking = {
    name: cleanName,
    email: cleanEmail,
    seats: Number(cleanSeats),
  };

  return { valid: true, booking };
}

if (typeof document !== "undefined") {
  const form = document.getElementById("bookingForm");
  const summaryBox = document.getElementById("ticketSummary");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const result = bookMovieTicket(
        document.getElementById("viewerName").value,
        document.getElementById("viewerEmail").value,
        document.getElementById("seatCount").value
      );

      if (!result.valid) {
        summaryBox.style.color = "#dc2626";
        summaryBox.innerHTML = result.errors.join("<br>");
      } else {
        const { name, email, seats } = result.booking;
        summaryBox.style.color = "#15803d";
        summaryBox.innerHTML = `
          <strong>Booking Confirmed!</strong><br>
          Passenger: ${name}<br>
          Email: ${email}<br>
          Seats Reserved: ${seats}
        `;
        console.log("Booking Object:", result.booking);
      }
    });
  }
} else {
  console.log("Node.js Booking Test:", bookMovieTicket("Aarav Sharma", "aarav@cinema.com", 4));
}
