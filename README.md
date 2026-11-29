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

## Good to know

The books are stored in memory. Each time the code changes, the server restarts and the data goes back to its initial state.
