# FSD: assignment 04

Student login and registration pages in PHP with a MySQL database, part of my [Full Stack Development assignments](https://github.com/PrahaladVK/FSD).

- `index.html` is the home page, with links to log in or sign up.
- `signup.html` checks the form in the browser (`script.js`), then `register.php` saves the user.
- `login.html` sends the email and password to `login.php`.
- `sample.php` lists the registered users.

Passwords are stored with `password_hash()` and checked with `password_verify()`, every query uses prepared statements, and anything shown back on a page is escaped.

## Running it

1. Install [XAMPP](https://www.apachefriends.org/) and start Apache and MySQL.
2. Copy this folder into `htdocs`, for example `htdocs/fsd`.
3. Open phpMyAdmin and run `schema.sql` to create the `fullstackdev` database and its `users_table`.
4. Go to http://localhost/fsd/.

The connection settings are in `db.php` and default to XAMPP's (`root` with no password). They can be changed with the `DB_HOST`, `DB_USER`, `DB_PASS` and `DB_NAME` environment variables.

`tests/smoke.sh` registers a user, logs in, tries a SQL injection login and checks the users table against a running copy. CI runs it against MySQL on every push to this branch.
