# Assignment 1 — BMI Calculator

**Subject:** Web Technologies 2  
**Student:** Meiram Bakhytzhan  
**Group:** SE-2508

## Objective

The goal of this assignment is to learn how to use Node.js, Express and HTTP requests by making a simple BMI calculator.

## 1. Project setup

The project was created with `npm init -y`. Express was installed with `npm install express`.

![Project setup](screenshots/01-npm-init.png)

![Express installation](screenshots/02-install-express.png)

## 2. Express server

The server runs on port 3000. The project uses HTML for the form and CSS for the design.

![Project structure](screenshots/03-project-structure.png)

![Express setup](screenshots/03b-express-setup.png)

![Running server](screenshots/04-server-start.png)

## 3. Routes and form

The GET route shows the form. The POST route sends the weight and height to the server. Express middleware reads the form data through `req.body`.

![Routes](screenshots/05-routes.png)

![BMI form](screenshots/06-home.png)

## 4. Input validation

Weight and height must be valid numbers greater than zero. Both the browser and the server check the input. If the input is wrong, an error message appears.

![Invalid input](screenshots/07-server-validation.png)

## 5. BMI calculation

BMI is calculated by dividing weight in kilograms by height in meters squared.

- Underweight: below 18.5
- Normal weight: 18.5 to below 25
- Overweight: 25 to below 30
- Obese: 30 or more

Each category has a different color.

### Underweight

![Underweight](screenshots/08-underweight.png)

### Normal weight

![Normal weight](screenshots/09-normal.png)

### Overweight

![Overweight](screenshots/10-overweight.png)

### Obese

![Obese](screenshots/11-obese.png)

## 6. Mobile design

The page also works on smaller screens.

![Mobile view](screenshots/12-mobile.png)

## Summary

The project uses Node.js and Express to receive form data, check the input and calculate BMI. The main parts of this assignment are GET and POST routes, middleware and server-side validation.
