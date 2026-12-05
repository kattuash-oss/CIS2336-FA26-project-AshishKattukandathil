
const menuButton = document.getElementById("menuButton");
const navMenu = document.getElementById("navMenu");

menuButton.addEventListener("click", function() {
    navMenu.classList.toggle("show");
});

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    const dateInput = document.getElementById("date");
    const bookingMessage = document.getElementById("bookingMessage");

    const today = new Date();
    const currentDate = today.toLocaleDateString("en-CA");

    dateInput.min = currentDate;

    bookingForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.toLowerCase();
        const room = document.getElementById("room").value;
        const date = dateInput.value;
        const time = document.getElementById("time").value;

        bookingMessage.style.color = "red";

        if (name === "") {
            bookingMessage.textContent = "Please enter your name.";
            return;
        }

        if (!email.endsWith("@uh.edu") && !email.endsWith("@cougarnet.uh.edu")) {
            bookingMessage.textContent = "Please enter a valid UH email address.";
            return;
        }

        if (room === "" || date === "" || time === "") {
            bookingMessage.textContent = "Please complete all fields.";
            return;
        }

        if (date < currentDate) {
            bookingMessage.textContent = "Please select a valid booking date.";
            return;
        }

        try {
            const availabilityResponse = await fetch(
                "/availability?room=" + encodeURIComponent(room) +
                "&date=" + date + "&time=" + time
            );

            const availability = await availabilityResponse.json();

            if (!availabilityResponse.ok) {
                bookingMessage.textContent = availability.message;
                return;
            }

            if (!availability.available) {
                bookingMessage.textContent = "This room is already booked at the selected time.";
                return;
            }

            const response = await fetch("/book", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    room: room,
                    date: date,
                    time: time
                })
            });

            const result = await response.json();

            if (response.ok) {
                bookingMessage.style.color = "green";
                bookingForm.reset();
            }

            bookingMessage.textContent = result.message;

        } catch (error) {
            bookingMessage.textContent = "Unable to connect to the server.";
        }
    });
}
