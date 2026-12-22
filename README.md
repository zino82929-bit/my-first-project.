# ZinouTools

A lightweight collection of everyday tools that run in the browser.

## Live features

- **Text counter** — count words, characters, characters without whitespace, and lines.
- **Text case converter** — convert text to uppercase, lowercase, title case, or sentence case.
- **Password generator** — create random passwords using the browser's Web Crypto API.
- **QR code generator** — create a QR code from text or a URL using a public QR service.
- **Quick notes** — save a note in the current browser using local storage.

## Run locally

No build tools or package installation are required.

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

For a local development server, you can also use the VS Code Live Server extension.

## Privacy

Most tools run locally in your browser. Quick notes are stored in the browser's local storage on the current device. The QR generator sends the entered text to the public QR service at `api.qrserver.com`, so do not enter private or sensitive information there.

## Tech stack

HTML, CSS, and vanilla JavaScript.

## Contributing

Issues and pull requests are welcome. For larger changes, open an issue first to discuss what you would like to change.

## License

MIT. See [LICENSE](LICENSE).
