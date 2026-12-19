# MovieFlix - IoBM Campus Cinema

A simple movie and series ticket booking website for the **Institute of Business Management (IoBM), Korangi Creek, Karachi**. Built as a first-semester group project with plain **HTML, CSS and basic JavaScript**. No server, database or framework is needed: open the files in a browser and it works.

Anyone can book: IoBM students and staff as well as external guests.

## Features

- 12 titles (8 movies and 4 series) with thumbnails
- Category filter (Bollywood, Hollywood, Lollywood, Series) and search
- Movie details page
- Step-by-step booking: showtime, seats, details, review, payment, confirmation
- 3 cinema halls, seat picker (up to 8 seats) and live price total
- Booking as an IoBM student/staff member or as an external guest
- Payment proof form with validation and a 20-minute seat hold
- Ticket page with **Save Booking** (.txt download) and **Print Ticket**
- My Booking lookup by reference and phone number
- Rules, payment and refund page, About & Contact page
- Responsive dark theme (navy and crimson) with Bebas Neue and Poppins fonts

## Pages

| # | Page | File | Group member |
|---|------|------|--------------|
| 1 | Home | `index.html` | Shaheer Faisal (42462) |
| 2 | Movie Listings | `movies.html` | Shaheer Faisal (42462) |
| 3 | Movie Details | `movie.html` | Shaheer Faisal (42462) |
| 4 | Showtime Selection | `showtime.html` | Manahil Saifi (42646) |
| 5 | Seat Selection | `seats.html` | Manahil Saifi (42646) |
| 6 | Booking Details | `details.html` | Manahil Saifi (42646) |
| 7 | Booking Review | `review.html` | Shoukat (43034) |
| 8 | Booking Confirmation | `ticket.html` | Shoukat (43034) |
| 9 | About & Contact | `contact.html` | Shoukat (43034) |
| + | Rules & Payment | `terms.html` | Shaheer Faisal (42462) |
| + | Payment | `payment.html` | Manahil Saifi (42646) |
| + | My Booking | `track.html` | Shoukat (43034) |

## Booking flow

```
Movies -> Showtime -> Seats -> Details -> Review -> Payment -> Confirmation
```

## Project structure

```
movieflix/
|-- index.html  movies.html  movie.html
|-- showtime.html  seats.html  details.html  review.html
|-- payment.html  ticket.html  track.html
|-- terms.html  contact.html
|-- css/style.css
|-- js/script.js
|-- images/
|   |-- logo.svg  title-logo.svg
|   |-- <movie-id>.svg        placeholder posters
|   `-- posters/              put real poster .jpg files here
`-- README.md
```

## How to run

1. Download or clone the repository.
2. Open `index.html` in any modern browser.

```
git clone https://github.com/YOUR-USERNAME/movieflix-iobm.git
```

## How to test the booking

1. Open **Movies** and click **Book** on any title.
2. Choose hall, date and time, then pick seats.
3. Enter your name, a mobile number such as `03001234567`, and an IoBM ID (at least 4 characters) or choose External guest.
4. Review the booking and continue to **Payment**.
5. Use any `03` sender number and a Transaction ID of 8 to 16 letters or digits, for example `ABC12345`.
6. On the confirmation page, use **Save Booking** or **Print Ticket**.
7. Find the booking again under **My Booking** with the reference and phone number.

## Real posters

Placeholder artwork is used by default. To show real posters, save `.jpg` files in `images/posters/` using these exact names:

- Movies: `eetha.jpg`, `fauzi.jpg`, `king.jpg`, `avengers.jpg`, `dune.jpg`, `maula.jpg`, `inception.jpg`, `idiots.jpg`
- Series: `squid.jpg`, `heist.jpg`, `stranger.jpg`, `ehd.jpg`

If a file is missing, the placeholder for that title is shown automatically. Use official posters or ones you are allowed to use. Posters belong to their respective owners.

## Customising

- **Cinema hall names:** edit the `HALLS` list in `js/script.js`. The names are placeholders.
- **Movies and series:** edit the `MOVIES` list in `js/script.js`.
- **Prices:** Standard Rs. 800, Gold Rs. 1,000, Premium Rs. 1,300. Change them in `seats.html` and the `PRICE_LABEL` list in `js/script.js`.
- **Payment account:** the Payment page does not show a wallet number. Add your Easypaisa or JazzCash account details to `payment.html` before real use.

## Technologies

- HTML5
- CSS3 (grid, flexbox, gradients, responsive layout)
- JavaScript (DOM, forms, `localStorage`)

## Limitations

- This is a demo. **Do not send real money.**
- Bookings are stored in the browser (`localStorage`), so they are visible only on the device and browser used to book.
- Payments are not checked by any server, and booked seats are a fixed demo list.

## Contact

- Email: movieflix@gmail.com
- Address: Institute of Business Management (IoBM), Korangi Creek, Karachi, Sindh 75190, Pakistan

## License

No license has been added yet. Add one (for example MIT) if you want others to reuse this code.
