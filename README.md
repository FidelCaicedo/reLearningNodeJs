# reLearning Node.js

![GitHub last commit](https://img.shields.io/github/last-commit/FidelCaicedo/reLearningNodeJs)

## Project Summary

reLearning Node.js is a personal project created as part of my backend upskilling journey, focusing on Node.js fundamentals. The idea is to start simple and incrementally build a more complex backend application. Currently, the project contains a minimal Node.js script and a basic Express server, and it will evolve step by step into a full RESTful API as I continue learning.

## Tech Stack

- **Node.js** – JavaScript runtime environment for executing server-side code.
- **Express.js** – Fast, minimalist web framework for Node.js to create APIs and web servers.

## Features Implemented So Far

- **Console Greeting**: A simple Node.js script that logs "Hello World" to the console.
- **Basic Server**: An Express.js server that listens on a port (e.g. 3000) and responds with a "Hello World" message for a single route (for example, responding to GET `/` requests).

These features lay the groundwork by verifying that Node and Express are set up correctly.

## Getting Started

Follow these steps to run the project locally on your machine:

1. **Prerequisites**: Make sure you have Node.js (and npm) installed. This project was started with Node.js LTS (e.g. Node 18+).

2. **Clone the repository**:
   ```bash
   git clone https://github.com/FidelCaicedo/reLearningNodeJs.git
   ```

3. **Navigate into the project directory**:
   ```bash
   cd reLearningNodeJs
   ```

4. **Install dependencies**: The Express framework is defined in the project dependencies. Install them by running:
   ```bash
   npm install
   ```

5. **Run the Node script (optional)**: You can test the simple Node script by running:
   ```bash
   node hello-world.js
   ```
   This should print "Hello World" in your terminal.

6. **Start the Express server**: Launch the server with:
   ```bash
   node server.js
   ```
   You should see a message like "Server is running on port 3000" in the console. Open your browser and navigate to `http://localhost:3000/` to see the "Hello World" response from the server.

Feel free to modify the code and play around – this project is all about learning by doing!

## Project Structure

The repository is organized in a very simple way since it's a learning project. Key files include:

```
reLearningNodeJs/
├── hello-world.js    # Simple Node.js script that logs "Hello World"
├── server.js         # Basic Express server defining one route
├── package.json      # Project metadata and dependencies (e.g., Express)
└── README.md         # Project documentation (you're reading it!)
```

As the project grows, the structure will evolve to accommodate new features (routes, controllers, etc.).

## Roadmap – What's Coming Next

I plan to incrementally add more features and improvements to this project as I learn. Some of the upcoming steps on the roadmap are:

- [ ] **CRUD Routes**: Implement multiple routes to Create, Read, Update, and Delete resources (turning the server into a simple RESTful API).
- [ ] **Middleware**: Introduce Express middleware for tasks like logging requests, error handling, and parsing request bodies.
- [ ] **Database Integration**: Connect the application to a database (for example, MongoDB or PostgreSQL) to start persisting data.
- [ ] **More Features**: Explore additional features such as user authentication, input validation, unit testing, and other best practices as the learning journey continues.

Stay tuned! Each of these features will be built step by step. The roadmap items might change or expand as I discover new topics to learn.

## Learning Goals

This project is driven by the desire to learn and reinforce backend development skills. By working on reLearning Node.js, I aim to:

- **Reinforce Node.js Fundamentals**: Solidify understanding of Node's core concepts (module system, asynchronous programming, environment setup).
- **Master Express Basics**: Gain hands-on experience with setting up an Express server, defining routes, and using middleware.
- **Build a RESTful API**: Learn how to design and implement CRUD operations and handle HTTP requests/responses in a clean way.
- **Integrate Databases**: Practice connecting Node.js applications to a database and performing data operations from an API.

## Side Journey

Also as part of this journey, I'm also doing leetcode challenge and doing another github side Project named ReLearningFastApiPython, so far I will upload here the name of the leetcode problems I have solved doing Javascript here and in the Python Project I will upload the other projects there.

## Disclaimer

This project has been done purely with Documentation, as a challenge to myself I have not used AI for anything here.

Most importantly, I want to enjoy the journey and build confidence with each feature I add.
