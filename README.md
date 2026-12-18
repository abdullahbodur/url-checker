# URL checker

The app validates URLs as you type. It uses mock server in the browser to check whether a URL points to a file or folder.

## Run locally

You need Node.js 24 and npm.

```sh
npm ci
npm start
```

Open <http://127.0.0.1:8080/>. Run tests with following command, `npm test`.

## Examples

- `https://example.org/docs` → Folder
- `https://example.org/docs/guide.pdf` → File
- `https://example.org/missing` → Not found
