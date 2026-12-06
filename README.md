# Aurora CS Course Scheduler

CSC3700 Final Milestone (version 3.0.0), branch `milestone3`.

A React app that shows the Aurora CS course catalog. Students register or log in, mark the courses
they have finished, and see which courses are Completed, Available, or Locked. Each student only sees
their own history.

Three programs run at the same time:

- `auth-server/` handles register and login and hands out JWT tokens (port 3001)
- `server/` is the course API. It checks the token on protected routes (port 3002)
- the React app in the project root (port 5173)

You need Node.js 18 or newer and a MySQL database you can connect to.

## 1. Create the .env files

There are three. Each folder has a `.env.example` to copy.

```bash
cp auth-server/.env.example auth-server/.env
cp server/.env.example server/.env
cp .env.example .env
```

Make a secret once and paste the same value into both `ACCESS_TOKEN_SECRET` lines
(`auth-server/.env` and `server/.env`):

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Then fill in your database host, user, password and name in `auth-server/.env` and `server/.env`.
The root `.env` already has the right URLs (`http://localhost:3002` and `http://localhost:3001`).

## 2. Set up the database

Run these in order against your database (phpMyAdmin SQL tab, or `mysql -h HOST -u USER -p DBNAME < file.sql`):

1. `server/sql/schema.sql` (drops and recreates the tables, so it is safe to rerun)
2. `server/sql/seed.sql` (the 10 courses and their prerequisites)
3. `server/sql/migration.sql` (adds the `password_hash` column to `users`, run this once)

Then create the three students. From the `auth-server` folder:

```bash
npm install
node util/seed.js
```

That makes `student1`, `student2` and `student3`, all with the password `password123`.
Running `migration.sql` a second time gives "Duplicate column name". To start over, rerun
`schema.sql`, `seed.sql`, `migration.sql` and `seed.js` in that order.

## 3. Start the three servers

Use three terminals.

Terminal 1, auth server:

```bash
cd auth-server
npm install
node server.js
```

Terminal 2, course API:

```bash
cd server
npm install
npm run dev
```

Terminal 3, React app, from the project root:

```bash
npm install
npm run dev
```

Open http://localhost:5173 and log in as `student1` / `password123`, or click Register to make a new account.

## Tests

`server/requests.http` (WebStorm HTTP Client) has the ten required cases at the top, in order, then some
extra checks. Run it top to bottom after step 2. The login requests save the tokens the later requests use.

## Notes

- Courses can be read without logging in. Adding, changing or deleting a course, and reading or saving
  completions, needs a token. No token gives 401, a bad or expired token gives 403.
- Tokens last one hour. The token is kept in the browser's localStorage and removed on logout.
- The `.env` files are not committed.

Joseph Barron, Fall 2026
