# bmi-calculator 
# BMI Calculator with Routing in Node.js

**Name:** Bolatbek Nurakhmet
**Group:** SE-2508

## Objective

The objective of this assignment is to learn Node.js routing and HTTP request handling by building a simple BMI (Body Mass Index) calculator web service with Express. The user enters weight and height in a form, the server validates the input, calculates the BMI and returns the result with a color-coded category.

## Project Structure

```
bmi-calculator/
├── public/
│   ├── style.css      # styling and color-coded results
│   └── script.js      # client-side validation
├── server.js          # Express server and routes
├── package.json
└── README.md
```

## How to Run

```bash
npm install
node server.js
```

Then open http://localhost:3000

---

## Step 1. Create a new Node.js project

I checked that Node.js is installed (`node -v`), created the project folder, initialized it with `npm init -y` and installed Express with `npm install express`. This created `package.json`, `package-lock.json` and the `node_modules` folder. I also created a `public` folder for static files (CSS and client-side JavaScript).

![Node version](screenshots/1-node-version.png)

![npm init and npm install express](screenshots/2-npm-install.png)

## Step 2. Create an Express server

In `server.js` I created an Express application with `express()` and made it listen on port 3000 using `app.listen(3000)`. When the server starts, it prints `Server running at http://localhost:3000` to the terminal.

![Server running](screenshots/3-server-running.png)

## Step 3. Middleware and request parsing

I enabled the built-in body parser with `app.use(express.urlencoded({ extended: true }))`, so the data of a POST form is available in `req.body`. I also added `express.static` to serve the files from the `public` folder (CSS and JS).

## Step 4. BMI calculator endpoints

- **GET /** renders an HTML form where the user enters weight (kg) and height (m).
- **POST /calculate-bmi** receives the form data, validates it and calculates the BMI.

**Server-side validation:** the server checks that both values are present, are finite numbers (`Number.isFinite`) and are strictly greater than 0. If the input is invalid, the server responds with status 400 and an error message, and the form is shown again.

![Empty form](screenshots/4-empty-form.png)

## Step 5. Return the BMI result

The BMI is calculated with the formula `BMI = weight (kg) / height (m)^2`. The category is determined by the BMI value:

| BMI | Category |
|---|---|
| < 18.5 | Underweight |
| 18.5 to < 25 | Normal weight |
| 25 to < 30 | Overweight |
| >= 30 | Obese |

The BMI value (one decimal place) and the category are shown on the same web page below the form.

Test results (height 1.75 m):

**Underweight** (45 kg)

![Underweight](screenshots/5-underweight.png)

**Normal weight** (70 kg)

![Normal](screenshots/6-normal.png)

**Overweight** (85 kg)

![Overweight](screenshots/7-overweight.png)

**Obese** (110 kg)

![Obese](screenshots/8-obese.png)

## Step 6. Enhance the user interface

I created a clean and responsive form using CSS (`public/style.css`):

- styled input fields, button (with hover effect) and a centered card layout;
- a media query for small screens;
- color-coded result: blue for Underweight, green for Normal, yellow for Overweight, red for Obese.

**Client-side validation** in `public/script.js` checks that weight and height are positive numbers before the form is sent and shows an error message if they are not. The server validates the input again, because client-side checks can be bypassed.

![Invalid input](screenshots/9-invalid-input.png)

## Step 7. Upload to GitHub

I initialized a Git repository, added a `.gitignore` (so `node_modules` is not uploaded), committed the project and pushed it to this public GitHub repository.

![GitHub repository](screenshots/10-github.png)

## Summary

In this assignment I built a BMI calculator with Node.js and Express. I learned how to create a server, define GET and POST routes, parse form data with `express.urlencoded`, serve static files and validate user input on both the client and the server. I also practiced working with Git and GitHub.

Problems I faced and how I solved them:
- PowerShell did not run `npm` because of the Execution Policy. I changed it with `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`.
- `git push` was rejected because the remote repository already had a commit. I solved it with `git pull origin main --allow-unrelated-histories` and then pushed again.
