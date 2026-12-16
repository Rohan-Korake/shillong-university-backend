<p align="center">
  <img src="./public/images/favicon.svg" width="15%" />
</p>

<h1 align="center"><b>Shillong University Backend</b></h1>

<p align="center">
<img src="https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E" />
<img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" />
<img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
<img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" />
<img src="https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white" />
<img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" />
<img src="https://img.shields.io/badge/bcrypt-003A70?style=for-the-badge&logo=keybase&logoColor=white" />
<img src="https://img.shields.io/badge/Nodemailer-2C3E50?style=for-the-badge&logo=gmail&logoColor=white" />
<img src="https://img.shields.io/badge/Nodemon-76D04B?style=for-the-badge&logo=nodemon&logoColor=white" />
<img src="https://img.shields.io/badge/ImageKit-FF6B00?style=for-the-badge&logo=cloudflare&logoColor=white" />
<img src="https://img.shields.io/badge/Resend-000000?style=for-the-badge&logo=gmail&logoColor=EA4335" />
</p>

This repository houses the server-side application and database layer for the **Shillong University Admissions & Marketing CRM**.

---

## Email Configuration

Set `RESEND_API_KEY` in the deployment environment. For production delivery to recipients other than the Resend account owner, verify a sending domain in Resend and set `RESEND_FROM_EMAIL` to a sender address on that domain (for example, `Shillong University <admissions@example.com>`). Without this setting, the app uses Resend's `onboarding@resend.dev` test sender, which is restricted to the account owner's email address.

---

---

## Project Structure

![Backend Structure](./public/images/backend-structure.png)

---

## API Documentation

### Content Type

All request bodies must use:

```http
Content-Type: application/json
```

### `POST auth/register`

**Request Body:**

```json
{
  "username": "testuser",
  "email": "testuser@example.com",
  "password": "TestPass123"
}
```

---

### `POST auth/verify-email`

Verify a user's email address using the verification token and email received through the URL parameters

**Request Body:**

```json
{
  "verificationToken:": "EMAIL_VERIFICATION_TOKEN"
}
```

---

### `POST auth/resend-email-verification`

Send a new email verification link by using the expired token and email received through the URL parameters when the previous verification token has expired.
**Request Body:**

```json
{
  "expiredToken": "EXPIRED_TOKEN",
  "email": "testuser@example.com"
}
```

---

### `POST /auth/login`

**Request Body:**

```json
{
  "username": "testuser",
  "email": "testuser@example.com",
  "password": "TestPass123"
}
```

---

### `POST /auth/forgot-password`

**Request Body:**

```json
{
  "email": "testuser@example.com"
}
```

---

### `POST /auth/reset-password`

Reset the user's password using the reset token received via email.
<br>
**Request Body:**

```json
{
  "token": "RESET_TOKEN_FROM_EMAIL",
  "newPassword": "NewPass123"
}
```

---

### `POST /auth/change-password`

**Protected Route:**

```http
Authorization: Bearer <access_token>
```

**Request Body:**

```json
{
  "oldPassword": "OldPass123",
  "newPassword": "NewPass123"
}
```

---

### `POST /auth/current-user`

Retrieve the profile details of the currently authenticated user using the access token.
<br>
**Protected Route:**

```http
Authorization: Bearer <access_token>
```

OR

```http
Cookie: accessToken=<httpOnly-cookie>
```

---

### `POST /healthcheck`

Check whether the server is running and responding correctly.

---

### `POST /auth/refresh-token`

**Request Body:**

```json
{
  "refreshToken": "your_refresh_token"
}
```

OR

```http
Cookie: accessToken=<httpOnly-cookie>
```

---

### `POST /auth/logout`

**Protected Route:**

```http
Authorization: Bearer <access_token>
```

OR

```http
Cookie: accessToken=<httpOnly-cookie>
```
