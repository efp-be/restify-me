# Restify me

A books API written in native Node.js. It works, but it does not follow the REST conventions: your job is to fix it.

The full statement is available in the [REST API course](https://training.konfer.be/rest-api/workshop/).

## Requirements

- Node.js 18 or higher

## Quick start

- Copy *.env.example* to *.env*
- Install the dependencies:

```bash
npm install
```

- Start the server:

```bash
npm run dev
```

- The API is available at http://localhost:3000/api/v1

## Architecture

Each folder of `src/` has a single responsibility:

| Folder | Responsibility |
| --- | --- |
| `config/` | Reads the environment variables |
| `routes/` | Lists the routes and the controller that handles each one |
| `services/` | Finds the route that matches the incoming request |
| `controllers/` | Handles the request and sends the response |
| `schemas/` | Validates the data sent by the client |
| `models/` | Holds the books |
| `errors/` | Defines the HTTP error class |
| `utils/` | Reads the request body and the id from the URL, sends the error responses |

This architecture is clean, but the API is not RESTful. Separating the responsibilities and following the REST principles are two different things: the first concerns how the code is organized, the second the contract that the API offers to its clients.

## Follow a request

Before changing anything, follow the request `POST /api/v1/books/update/3` through the code with the debugger:

- Open a JavaScript Debug Terminal in VS Code and run `npm run dev`
- Put a breakpoint at the start of the `router` function in `services/router.service.js`, then send the request from Insomnia
- Step through the code until the response is sent, and note each file you go through
- Do it again with an id that does not exist, then with invalid data: which status code does the API return?

## Good to know

The books are stored in memory. Each time the code changes, the server restarts and the data goes back to its initial state.