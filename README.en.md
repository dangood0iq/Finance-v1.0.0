# Dangood Finance

[Русский](README.md)

An offline finance tracker for Windows x64. Track income and expenses in RUB,
review monthly spending by category, and set category budgets.

## Getting started

If a [GitHub release](../../releases/latest) is available, download
`Dangood-Finance-Windows-x64.exe` and open it. Otherwise, build the application
from source using the steps below. The packaged app runs offline without installation.

Use the **RU / EN** menu next to the month picker to change the interface
language. The app remembers your choice.

Your journal is stored in `%APPDATA%\DangoodFinance\finance.json`. Use **Data and
settings** to export or restore a JSON backup, including backups from the web
version. You can export the current month to CSV from **Transactions**.

## Build from source

With Node.js 22 or later installed, run these commands:

```sh
npm ci
npm run build:win
```

The executable appears in the `release` directory. To run the app directly
from the source checkout, use `npm start`.

Pushing a version tag such as `v1.0.0` starts the GitHub Actions workflow that
builds and publishes the executable as a release asset.
