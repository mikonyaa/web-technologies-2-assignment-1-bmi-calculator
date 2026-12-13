# Assignment 1 — Server-Side Programming Fundamentals with Node.js

## BMI Calculator with Routing in Node.js

**Student name** — Meiram Bakhytzhan

**Group** — SE-2508

## Objective

Build a small web app to learn how a Node.js server handles HTTP requests. The app takes weight and height and shows the body mass index (BMI) and its category.

## How to run the app

Open the project folder in a terminal. With Node.js and npm installed, run the following commands.

```bash
npm ci
npm start
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). Press Ctrl+C to stop the server.

If another app uses that address on a Mac or Linux computer, run `BMI_HOST=::1 npm start` and open [http://[::1]:3000](http://[::1]:3000). The setup in the screenshots uses this second address.

## Step 1 — Start the Node.js project

I checked that Node.js was installed and ran `npm init -y` to create `package.json`.

![Terminal after npm init -y](screenshots/01-npm-init.png)

## Step 2 — Install Express

I ran `npm install express`. The package lock saves the versions used by the project.

![Terminal after installing Express](screenshots/02-install-express.png)

## Step 3 — Set up the server and project files

`server.js` starts Express on port 3000. The HTML form is in `views/index.html`, and the styles are in `public/style.css`. The `.gitignore` file keeps `node_modules` out of Git.

![Project folders and files in Terminal](screenshots/03-project-structure.png)

![Express and middleware setup in the editor](screenshots/03b-express-setup.png)

![Server running on port 3000 in Terminal](screenshots/04-server-start.png)

## Step 4 — Add the form and routes

`GET /` opens the form. The user enters weight in kilograms and height in meters. The form sends both values to `POST /calculate-bmi`. The middleware `express.urlencoded({ extended: true })` makes the form data available in `req.body`.

![GET and POST routes in the editor](screenshots/05-routes.png)

![BMI calculator form before entering values](screenshots/06-home.png)

## Step 5 — Check both inputs

The browser checks the two fields before it sends the form. The server also checks that both values are present, finite, and greater than zero. If the server gets a bad value, it returns the form with a clear message and HTTP status 400.

![Error shown by the server when it receives zero for weight](screenshots/07-server-validation.png)

## Step 6 — Calculate and show BMI

The server divides the weight by the height twice. For example, `70 / 1.75 / 1.75` gives about `22.86`. It keeps 15 significant digits to avoid small number errors near a limit. For example, 64 kg and 1.6 m give a BMI of 25. The server picks the category before it rounds the number for the page.

| BMI | Category | Color |
| --- | --- | --- |
| Below 18.5 | Underweight | Blue |
| 18.5 to below 25 | Normal weight | Green |
| 25 to below 30 | Overweight | Yellow |
| 30 or more | Obese | Red |

If rounding would move the result to the next category, the page shows it as below the limit, for example `< 25.00`.

![Underweight result for 50 kg and 1.75 m](screenshots/08-underweight.png)

![Normal weight result for 70 kg and 1.75 m](screenshots/09-normal.png)

![Overweight result for 82 kg and 1.75 m](screenshots/10-overweight.png)

![Obese result for 95 kg and 1.75 m](screenshots/11-obese.png)

## Step 7 — Check the layout and results

On a phone, the result goes below the form. In Chrome I checked all four categories, values around 18.5, 25, and 30, and blank, zero, negative, and invalid inputs. I also checked the layout at widths from 320 to 1200 pixels.

![Form and result on a 390 px wide mobile screen](screenshots/12-mobile.png)

## Summary and reflection

I started with the server and form, then added the input checks, BMI result, and styles. The tests near the limits showed why the app picks a category before it rounds the result for the page.
