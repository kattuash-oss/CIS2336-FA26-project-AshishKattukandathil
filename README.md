
# UH Sugar Land Student Center Web App

## Project Description

This website was created for the new UH Sugar Land Student Center. Students can learn about the center, view frequently asked questions, and book a room to study or work on group projects.

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express

## Project Structure

```text
project-folder/
├── frontend/
│   ├── images/
│   ├── index.html
│   ├── FAQ.html
│   ├── roombooking.html
│   ├── reference.html
│   ├── styles.css
│   └── script.js
├── backend/
│   └── app.js
├── package.json
├── package-lock.json
└── README.md
```

## How to Run the Website

1. Make sure Node.js is installed.
2. Open the project folder in VS Code.
3. Open a terminal in the main project folder.
4. Run the following commands:

```bash
npm install
node backend/app.js
```

5. Open http://localhost:8080 in a browser.

## How to Test the Website

1. Test the navigation links on each page.
2. Resize the browser and test the Menu button.
3. Open and close the five FAQ questions.
4. Go to the Room Booking page.
5. Enter a name, valid UH email, room, date, and time.
6. Submit the form and check for a confirmation message.
7. Try booking the same room, date, and time again.
8. Check that the second booking is declined.
9. Test the form with missing or invalid information.

## Backend Functionality

The backend uses GET requests to check room availability and POST requests to process room bookings. Booking information is stored in a JavaScript object. If a room is already booked for the selected date and time, the booking request will be declined.

All booking information is cleared when the server is restarted.

## Developer Contact

Name: Ashish Kattukandathil

Email: akattuka@CougarNet.UH.EDU