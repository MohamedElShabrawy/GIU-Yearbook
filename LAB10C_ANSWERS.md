# Lab 10C: answers

## Questions in the steps

**Question 1. Why a hash?**
If the database leaks, the attacker gets hashes and not passwords. A hash cannot be turned back into the password, and bcrypt (`$2y$12$`) is slow on purpose, so guessing is expensive. The server can still check a login: it hashes the password that was typed, with the salt and cost stored inside the hash, and compares the two results.

**Question 2. Public and protected routes**
Public: `POST /auth/login`, `GET /students`, `GET /students/{id}`. Protected: `GET /auth/me`, `POST /auth/logout`, and creating, changing, deleting and uploading a photo for a student. A visitor gets **401**, because the server does not know who they are. 403 would mean "I know who you are, and you may not do this".

**Question 3. The cookies of A4**
`Set-Cookie` contains a new `XSRF-TOKEN` and a new `laravel_session`, each with an expiry time, `path=/` and `samesite=lax`. `laravel_session` also has `httponly`, which stops JavaScript from reading it. `XSRF-TOKEN` is not hidden, because the Angular app must read it and copy it into the `X-XSRF-TOKEN` header. On its own it does not sign anybody in.

**Question 4. Deleting another student's record**
Yes, they can: the routes only check that somebody is signed in. This is an **authorization** problem. A policy would stop it: allow `update` and `delete` only when `$user->student_id === $student->id`, and answer 403 otherwise.

**Question 5. Sessions and REST**
Strictly, no: REST wants every request to contain everything the server needs, and a session id only points to state kept on the server. Many REST-style APIs accept this for login only. A JWT carries the user's id and expiry in the token itself, so the server only checks the signature and stores nothing.

**Question 6. `document.cookie`**
`laravel_session` is `HttpOnly`, so the browser hides it from JavaScript. `XSRF-TOKEN` is not. An injected script could read the CSRF token, but it could not steal the session id and use it on another computer. It could still send requests from the victim's open page.

## Step 10: cookie session or JWT?

| | Session cookie (Sanctum) | JWT |
|---|---|---|
| Client holds | A random session id | A signed token with the user's claims |
| Kept in | An `HttpOnly` cookie | Usually memory or `localStorage` |
| Sent by | The browser, automatically | Our code, in the `Authorization` header |
| Server stores | The session | Nothing |
| Main risk | CSRF | Theft of the token through XSS |
| Logout | Immediate: the session is deleted | The token works until it expires, unless there is a blocklist |
| Best for | Our own web app | Mobile apps and other servers |

**1. Why is a session cookie the better fit for this app?**
The Angular app and the API belong to the same project, and the browser is the only client. An `HttpOnly` cookie keeps the session id away from JavaScript. The browser sends it by itself, so we need no code to store or attach a token. Signing out works at once, because the server deletes the session.

**2. A mobile app and a partner's server must also call the API.**
I would use tokens for those clients, for example short-lived JWTs, because they do not handle browser cookies and CSRF tokens well. The Angular app can keep its cookie session if the API accepts both. If everything moved to JWT, Angular would need to store the token, an interceptor would add `Authorization: Bearer ...` to each request, and the CSRF step would go. Logout would also have to delete the token.

**3. A laptop is stolen while the student is signed in.**
With sessions, delete that user's rows in the `sessions` table and change their `remember_token`, because "Keep me signed in" could otherwise start a new session. The thief loses access on the next request. If nobody does this, a session ends after 120 minutes without activity, but the "remember" cookie lasts much longer. With a JWT the thief keeps access until the token expires, unless the server has a blocklist, and refresh tokens must be revoked too.

**4. XSS or CSRF?**
For the session cookie, CSRF is the special worry, because the browser attaches the cookie automatically. The CSRF token and `SameSite=Lax` stop it. For a JWT in `localStorage`, XSS is the bigger worry, because a script can read the token and use it anywhere. Escaping output (Angular does this by default), a Content Security Policy and short token lifetimes reduce it. XSS is dangerous for cookies as well, since a script can act inside the open page.

## Reflection questions

1. **Authentication or authorization.** Authentication asks who you are and fails with 401. Authorization asks whether you may do this and fails with 403.
2. **Why only the cookie needs a CSRF token.** The browser adds cookies to requests by itself, even when another site starts them. It never adds a Bearer token by itself, so another site cannot forge that request.
3. **`laravel_session` and XSS.** JavaScript cannot read it because it is `HttpOnly`. The app is not immune: an injected script can still send requests as the user while the page is open.
4. **`auth:sanctum`.** It is middleware on the Laravel server. It runs before the controller, checks for a signed-in user, and answers 401 if there is none.
5. **The proxy.** The browser then sees one origin, `localhost:4200`. Angular adds the CSRF header to these relative URLs, and there is no CORS problem.
6. **Revoking a JWT.** The server stores nothing about it. Any token with a valid signature is accepted until it expires, unless we add a blocklist.
7. **401 for `/auth/me`.** Angular must be able to tell "signed in" from "not signed in". The guard calls `/auth/me` after a reload: a success opens the page, and an error such as 401 redirects to `/login`.
