
const express = require("express");
const path = require("path");

const app = express();
const port = 8080;

const bookings = {};

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/", function(req, res) {
    res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.get("/availability", function(req, res) {
    const room = req.query.room;
    const date = req.query.date;
    const time = req.query.time;

    if (!room || !date || !time) {
        return res.status(400).json({
            message: "Please complete all booking fields."
        });
    }

    const bookingKey = room + "-" + date + "-" + time;

    res.json({
        available: !bookings[bookingKey]
    });
});

app.post("/book", function(req, res) {
    const name = req.body.name;
    const email = req.body.email;
    const room = req.body.room;
    const date = req.body.date;
    const time = req.body.time;

    if (!name || !email || !room || !date || !time) {
        return res.status(400).json({
            message: "Please complete all fields."
        });
    }
    const validRooms = ["Room 1", "Room 2", "Room 3", "Room 4", "Room 5"];

const validTimes = [
    "09:00", "10:00", "11:00", "12:00",
    "13:00", "14:00", "15:00", "16:00"
];

const currentDate = new Date().toLocaleDateString("en-CA");

if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({
        message: "Please enter your name."
    });
}

if (typeof email !== "string" ||
    !/^[^\s@]+@(uh\.edu|cougarnet\.uh\.edu)$/i.test(email)) {
    return res.status(400).json({
        message: "Please enter a valid UH email address."
    });
}

if (!validRooms.includes(room)) {
    return res.status(400).json({
        message: "Please select a valid room."
    });
}

if (!validTimes.includes(time)) {
    return res.status(400).json({
        message: "Please select a valid time."
    });
}

if (typeof date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    isNaN(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date ||
    date < currentDate) {
    return res.status(400).json({
        message: "Please select a valid booking date."
    });
}

    const bookingKey = room + "-" + date + "-" + time;

    if (bookings[bookingKey]) {
        return res.status(409).json({
            message: "This room is already booked at the selected time."
        });
    }

    bookings[bookingKey] = {
        name: name,
        email: email,
        room: room,
        date: date,
        time: time
    };

    res.json({
        message: "Your room has been booked successfully!"
    });
});

app.listen(port, function() {
    console.log("Server running at http://localhost:8080");
});
