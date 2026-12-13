# Assignment 1: BMI Calculator with Routing in Node.js

Kusmangaliev Asanali
SE-2509

## Objective

The objective of this assignment is to learn Node.js routing and handling of HTTP requests.
I built a BMI (Body Mass Index) calculator web service with Node.js and Express that takes
the user's weight and height from an HTML form, validates the input, calculates the BMI
and returns the result with a category. And I did it in famous kazakh "Toktar fight club" style. 

## Step 1: Create a new Node.js project

Node.js was installed and the versions of Node.js and npm were checked in the terminal.
The project was initialized with `npm init -y`, and Express was installed with `npm install express`.

Node.js and npm versions:

![Node.js and npm versions](screenshots/01-node-versions.png)

`package.json` with the Express dependency:

![package.json](screenshots/02-package-json.png)

## Step 2: Create an Express server

A basic Express server was created in `index.js`. It listens on port 3000
and prints a message to the console when it starts.

Server running at http://localhost:3000.

![Project structure](screenshots/11-structure.png)

## Step 3: Middleware and request parsing

The built-in middleware `app.use(express.urlencoded({ extended: true }))` was enabled,
so the data of POST form submissions is available in `req.body`.

## Step 4: BMI calculator endpoint

**GET /** renders an HTML form where the user enters weight (kg) and height (m).

![Form on the home page](screenshots/03-form.png)

**POST /calculate-bmi** receives the weight and height from `req.body` and converts them to numbers.

Server-side validation checks that both values are present, are finite numbers
and are strictly greater than 0. If not, the server responds with status 400 and an error message by the alert, which will be below.

Server-side validation (request sent with `curl`, so the browser check is bypassed):

![Server-side validation](screenshots/09-curl.png)

## Step 5: Return the BMI result

The BMI is calculated with the formula `BMI = weight (kg) / height (m)^2`.
The result page shows the BMI value and the category:

- Underweight: BMI < 18.5
- Normal weight: 18.5 <= BMI < 25
- Overweight: 25 <= BMI < 30
- Obese: BMI >= 30

The categories are checked with `if / else if / else` from the lowest value to the highest,
so there are no gaps between the ranges.

Underweight (weight 50, height 1.75):

![Underweight result](screenshots/04-underweight.png)

Normal weight (weight 70, height 1.75):

![Normal weight result](screenshots/05-normal.png)

Overweight (weight 85, height 1.75):

![Overweight result](screenshots/06-overweight.png)

Obese (weight 100, height 1.75):

![Obese result](screenshots/07-obese.png)

## Step 6: Enhance the user interface

The form is clean and responsive: the card has `width: 100%` and `max-width`,
and the page uses the viewport meta tag.

Client-side validation: As I said earlier JavaScript checks that weight and height are positive numbers
before the form is submitted and shows an `alert` if they are not.

![Alert for invalid input](screenshots/08-alert.png)

CSS styling is used for the input fields, buttons and layout (dark theme inspired by Toktar Fight Club).
The result is color-coded by category: blue for Underweight, green for Normal weight,
yellow for Overweight, red for Obese.

Desktop view:

![Responsive view: desktop](screenshots/10-responsive.png)

Mobile view:

![Responsive view: mobile](screenshots/10.1-responsive.png)

## How to run

```
npm install
node index.js
```

Then open http://localhost:3000 in the browser.

## Summary of the work process

## Summary of the work process

First, I installed Node.js and Express and created a basic server on port 3000.
Then I added the `express.urlencoded` middleware and created two routes:
`GET /` with an HTML form for weight and height, and `POST /calculate-bmi`
which calculates the BMI and determines the category.
After that I added server-side validation (values must be finite numbers greater than 0)
and client-side validation with an `alert`. Finally, I styled the page with CSS,
made it responsive and color-coded the results by category. I tested each step
in the browser with different values and checked the server validation with `curl`.
Finally, I uploaded the project to a public GitHub repository.

## Final reflection

This assignment helped me understand how a web server works. I learned the difference
between GET and POST routes: GET shows the form, and POST receives and processes the data.
I also learned that the server must validate input itself, because client-side checks
can be bypassed. The hardest part was the syntax of JavaScript, since I started with
no experience in Node.js, but building the project step by step helped me understand it.