# React Quote Fetcher

A simple React app that fetches random inspirational quotes from a public API and displays them, with proper loading and error handling.

## Features

- Fetches a random quote on page load
- "Get New Quote" button to fetch again on demand
- Loading state with a spinner while the request is in progress
- Error handling for failed requests or bad responses

## Tech Stack

- React (Hooks: `useState`, `useEffect`)
- Fetch API for HTTP requests
- [Inspo Quotes API](https://inspo-quotes-api.herokuapp.com/quotes/random)

## Getting Started

### Prerequisites

- Node.js installed on your machine

### Installation

```bash
git clone https://github.com/ClydeCenteno1/react-quote-fetcher.git
cd react-quote-fetcher
npm install
npm start
```

The app will run locally at `http://localhost:3000`.

## What I Learned

This project was built to practice core React concepts:

- Managing component state with `useState`
- Running side effects on mount with `useEffect`
- Handling asynchronous API calls with `async`/`await`
- Proper error handling with `try`/`catch`
- Managing loading states so the UI doesn't feel broken while waiting on data

## License

This project is open source and available under the [MIT License](LICENSE).
