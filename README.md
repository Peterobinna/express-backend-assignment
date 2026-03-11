````md
# Basic Express.js Backend

This project is a basic Express.js backend created for a guided class activity. It demonstrates how to build a simple server, define routes, use middleware, handle route parameters and query parameters, and accept JSON data through a POST request.

## Features

This Express application includes:

- A root route
- Additional routes for about and contact pages
- A route that returns a list of users in JSON format
- A dynamic route that reads a user ID from the URL
- A search route that reads query parameters
- A POST route that accepts user data
- Middleware that logs incoming request URLs

## Technologies Used

- Node.js
- Express.js

## Project Structure

```bash
my-express-app/
├── index.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```
````

## Installation

1. Clone the repository:

   ```bash
   git clone <your-repository-link>
   ```

2. Move into the project folder:

   ```bash
   cd my-express-app
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

## Run the Server

Start the server with:

```bash
node index.js
```

The server will run at:

```bash
http://localhost:3000
```

## Available Routes

### GET /

Returns the home page message.

### GET /about

Returns a simple about page message.

### GET /contact

Returns a fictional contact email.

### GET /users

Returns a JSON list of users.

### GET /users/:id

Returns the user ID requested in the URL.

Example:

```bash
/users/1
```

### GET /search?name=alice

Reads the `name` query parameter and returns it in the response.

Example:

```bash
/search?name=alice
```

### POST /users

Accepts JSON data from the client and returns a confirmation response.

Example request body:

```json
{
  "name": "David",
  "age": 25
}
```

## Middleware

This project uses middleware for:

- Parsing JSON request bodies using `express.json()`
- Logging the request URL for every incoming request

## Notes

- The `node_modules` folder is excluded from GitHub using `.gitignore`
- Dependencies can be reinstalled at any time using `npm install`

## Author

Created as part of an Express.js backend guided activity.

````

---

# Part 7: Add README and `.gitignore` to Git

After creating both files, run:

```bash
git add .
git commit -m "Add README and gitignore"
git push
````

If you have not pushed before, use:

```bash
git push -u origin main
```

---

# Part 8: What your project should look like now

Your VS Code Explorer should look something like this:

- `index.js`
- `package.json`
- `package-lock.json`
- `.gitignore`
- `README.md`
- `node_modules` ← exists on your computer, but should not be uploaded

---

# Part 9: Best version of `.gitignore`

For this assignment, `node_modules` is enough, but this version is better:

```bash
node_modules
.env
.DS_Store
```

You can use that instead if you want.

---

# Part 10: Exact command order if you want the cleanest flow

If you are doing it now from this point, use this order:

```bash
git init
git add .
git commit -m "Initial Express backend assignment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
git push -u origin main
```

If `node_modules` was already tracked, run this before `git add .`:

```bash
git rm -r --cached node_modules
```

---

# Super short version

Create `.gitignore`:

```bash
node_modules
```

Create `README.md` with the content I gave you.

Then run:

```bash
git add .
git commit -m "Add README and gitignore"
git push
```

If you want, next I can give you the exact final files for `.gitignore`, `README.md`, and `index.js` together in one clean copy-paste block.
