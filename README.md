# 📚 Book Store – Frontend

Next.js + TypeScript frontend for Book Store microservices.

---

## 🚀 Features

* Sign Up / Sign In with **JWT + 2FA**
* Role-based views: USER, PUBLISHER, ADMIN
* Browse, search & paginate books
* Create/update books (Publisher/Admin)
* MailHog integration for OTP (local dev)
* API Gateway integration

---

## 🏗 Tech Stack

* Next.js 15 (App Router)
* TypeScript
* Axios / fetch for API calls
* TailwindCSS / shadcn UI

---

## 📦 Running Locally

1. Clone repo
2. `npm install` or `yarn install`
3. `npm run dev`
4. Visit `http://localhost:3000`
5. Ensure backend services are running, MailHog at `http://localhost:8025`

---

## 📌 Notes

* Frontend handles routing & UI only; all auth/business logic on backend
* Uses API rewrites to hide internal endpoints
* SessionStorage for temporary OTP state  
