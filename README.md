# PetCare (CSSE4103) – Week 11 build

Lost & Found pet reports with **Redux Toolkit** (client) and a **Node/Express + MongoDB** REST API with full CRUD.

## Run it
Requires Node 18+ and a MongoDB Atlas cluster (DBHOST is the part of the Atlas connection string between `@` and `/`).

```bash
# 1) API
cd server
cp .env.example .env        # then fill in DBUSER, DBPASS, DBHOST, DBNAME, JWT_SECRET
npm install
npm run seed                # optional: demo user + 5 reports (sara@example.com / Password1)
npm run dev                 # http://localhost:5000 (nodemon)

# 2) Client (new terminal)
cd client
npm install
npm run dev                 # http://localhost:5173
```

## API
| Method | Route | Auth | Purpose |
|---|---|---|---|
| POST | /api/auth/register | – | Create account |
| POST | /api/auth/login | – | Log in, returns JWT |
| GET | /api/reports?type=&search= | – | Read all (filter/search) |
| GET | /api/reports/mine | ✔ | Read my reports |
| GET | /api/reports/:id | – | Read one |
| POST | /api/reports | ✔ | Create |
| PUT | /api/reports/:id | ✔ owner/admin | Update |
| DELETE | /api/reports/:id | ✔ owner/admin | Delete |

## Where things live
- Login / registration: `server/controllers/authController.js` (server validation, bcrypt) and `client/src/validations/*.js` (Yup), `client/src/pages/Login.jsx`, `Register.jsx` (Formik), `client/src/store/authSlice.js`
- DB connection from `.env`: `server/config/db.js`
- Server-side validation + business logic: `server/controllers/*.js`
- Mongo schemas (Text, Number, Boolean, Date): `server/models/Report.js`
- Redux slices (sync reducers + async thunks): `client/src/store/`
- Required controls (TextBox, Dropdown, Radio, Checkbox, Date-picker, Button, Navbar search): `ReportFormPage.jsx`, `Navbar.jsx`


## Adding your own pictures
Put your logo in `client/public/images/petcare-logo.png`.
Put the picture for the Login and Registration pages in `client/public/images/auth-pets.jpg`.
The code already points to these file names. You can replace the pictures at any time.

## Pet report image upload
On the report form, users can choose an image from their device. Uploaded images are saved in `server/uploads/` and displayed with the pet report. The server uses Multer for this upload, so run `npm install` in the `server` folder after receiving the updated project.
