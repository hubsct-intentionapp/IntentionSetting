# How to Run Moon Cycle Intentions

This app runs entirely on your own computer — nothing is deployed anywhere. Running it
starts a local web server ("localhost") that only your computer can see, and you view it
in your browser like any other website.

## First-time setup

You need [Node.js](https://nodejs.org) installed (this project was built and tested with
Node v22). If you're not sure whether you have it, open Terminal and run:

```
node --version
```

If that prints a version number, you're set. If it says "command not found," install
Node.js from [nodejs.org](https://nodejs.org) (the "LTS" version) first.

Then, from the project folder, install the app's dependencies (only needed once, or
again after pulling new changes that add dependencies):

```
npm install
```

## Starting the app

From the project folder, run:

```
npm run dev
```

You'll see output like:

```
  VITE  ready in 76 ms

  ➜  Local:   http://localhost:5173/
```

Open that `http://localhost:5173/` address in your browser (Chrome, Safari, Firefox —
any modern browser works). That's the app.

## Stopping the app

Go back to the Terminal window running it and press `Ctrl + C`. The local server stops
and the page will no longer load until you run `npm run dev` again.

## If the address is already in use

If you start it twice, or a previous run didn't shut down cleanly, Vite will pick the
next open port instead (`5174`, `5175`, ...) and print the new address — just use
whatever URL it shows you.

## A note on your data

Everything you enter (intentions, journal entries) is saved in your browser's local
storage, tied to that specific browser on that specific computer — not on a server, and
not synced anywhere. Closing the terminal or stopping the server does **not** erase your
data; it's still there the next time you run `npm run dev` and open the page again in the
same browser. Use the Settings page's export/backup option if you want a copy saved
outside the browser.

## Other useful commands

```
npm run build     # produces a production-ready build in dist/ (not needed for everyday use)
npm run test      # runs the automated test suite
npm run lint      # checks code style
```
