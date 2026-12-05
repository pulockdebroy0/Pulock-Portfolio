# Admin access

## Sign in

Open `https://pulockdebroy.com/admin/login` and use the admin account credentials configured for this deployment. Do not store passwords or secret values in this repository.

## First-time setup

Open `https://pulockdebroy.com/admin/init` only when the admin account has not yet been created. Enter the setup secret from the project environment along with the admin email and a unique password of at least 12 characters. The server validates the setup secret and stores a salted scrypt password hash. The setup secret is never embedded in the page source.

## Change an existing password

After signing in, open **Account security** in the admin navigation and update the password. A password that appeared in a tracked file or commit history should be treated as exposed and replaced immediately. Removing it from the current files does not erase prior Git history.

## Admin features

- Dashboard, media, portfolio, publications, messages, and contact information
- Account security and logout
- Admin API requests use the HTTP-only session cookie; browser JavaScript does not store session tokens
