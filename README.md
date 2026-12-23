# Assignment 2: Web Application Architecture with Express (Personal Portfolio Management System)

**Student Name:** Madi Shalabay
**Group:** SE-2510  
**Course:** Web Technologies 2 (Back End)  

---

## Objective

The objective of this assignment is to build a backend REST API using **Node.js** and **Express.js** for managing personal portfolio profiles. The project focuses on **MVC architecture**, modular routing (`express.Router()`), custom validation middleware, CRUD operations, and centralized error handling.

---

## Project Structure

```text
assignment2/
├── controllers/
│   └── profileController.js   # Request handling, validation checks, and HTTP responses
├── middleware/
│   └── validateProfile.js     # Validates required profile fields (400 Bad Request)
├── models/
│   └── profileModel.js        # In-memory data storage and CRUD helpers
├── routes/
│   └── profileRoutes.js       # Modular routes using express.Router()
├── screenshots/               # Postman and setup screenshots
├── .gitignore                 # Excludes node_modules/ from Git
├── app.js                     # Express server setup, middleware, and error handling
├── package.json               # Project metadata, scripts, and dependencies
└── README.md                  # Project report and documentation
```

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/profiles` | Retrieve all profiles |
| `GET` | `/api/profiles/:id` | Retrieve a specific profile by ID |
| `POST` | `/api/profiles` | Create a new profile |
| `PUT` | `/api/profiles/:id` | Update an existing profile |
| `DELETE` | `/api/profiles/:id` | Delete a profile |

---

## Step-by-Step Implementation & Testing

### Step 0: Project Initialization and Server Setup
![Step 0: Setup and Running Server](screenshots/step0_setup.png)

Initialized the Node.js project (`npm init -y`), installed Express (`npm install express`), organized the files following the MVC pattern, and started the server on `http://localhost:3000`.

---

### Step 1: Retrieve All Profiles (`GET /api/profiles`)
![Step 1: GET All Profiles](screenshots/step1_get_all.png)

Sent a `GET` request to `/api/profiles`. The server returned status `200 OK` with a JSON array of all stored profiles.

---

### Step 2: Retrieve a Specific Profile (`GET /api/profiles/:id`)
![Step 2: GET Profile by ID](screenshots/step2_get_by_id.png)

Sent a `GET` request to `/api/profiles/1`. The server returned status `200 OK` with the matching profile object.

---

### Step 3: Create a New Profile (`POST /api/profiles`)
![Step 3: POST Create Profile](screenshots/step3_post.png)

Sent a `POST` request to `/api/profiles` with a valid JSON body (`name`, `email`, `title`, `bio`). The validation middleware passed the request, and the server returned status `201 Created` with the newly created profile (`id: 2`).

---

### Step 4: Update an Existing Profile (`PUT /api/profiles/:id`)
![Step 4: PUT Update Profile](screenshots/step4_put.png)

Sent a `PUT` request to `/api/profiles/1` with updated JSON fields. The server returned status `200 OK` with the updated profile.

---

### Step 5: Delete a Profile (`DELETE /api/profiles/:id`)
![Step 5: DELETE Profile](screenshots/step5_delete.png)

Sent a `DELETE` request to `/api/profiles/2`. The server removed the profile from the array and returned status `200 OK` with a confirmation message.

---

### Step 6: Validation Error Handling (`400 Bad Request`)
![Step 6: 400 Bad Request](screenshots/step6_400_bad_request.png)

Sent a `POST` request to `/api/profiles` with missing required fields. The `validateProfile` middleware intercepted the request and returned status `400 Bad Request` with a clear JSON error message.

---

### Step 7: Nonexistent Resource (`404 Not Found`)
![Step 7: 404 Profile Not Found](screenshots/step7_404_not_found.png)

Sent a `GET` request to `/api/profiles/999`. Since no profile exists with that ID, the controller returned status `404 Not Found`.

---

### Step 8: Unknown Route (`404 Not Found`)
![Step 8: 404 Unknown Route](screenshots/step8_404_route.png)

Sent a `GET` request to `/api/unknown`. The catch-all middleware in `app.js` handled the request and returned status `404 Not Found`.

---

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd assignment2
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Test the endpoints in Postman at `http://localhost:3000/api/profiles`.

---

## Summary and Reflection

In this assignment, I developed a RESTful backend API for personal portfolio management using Node.js and Express.js. By applying the MVC architecture, I separated data management (`models/`), request handling (`controllers/`), and route definitions (`routes/`), keeping `app.js` clean and focused on server setup and centralized error handling. Testing both valid and invalid requests in Postman helped me verify HTTP status codes (`200`, `201`, `400`, `404`, `500`) and ensure consistent JSON responses.