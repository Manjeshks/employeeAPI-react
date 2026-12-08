# Employee Management System (React)

A React frontend for an Employee Management application. It talks to a .NET Web API backend and includes authentication, role-based permissions and employee CRUD.

## Features

- Register, login, forgot password and forgot username
- OTP verification and reset password
- JWT-based authentication with token handling
- Role-based permissions
- Dashboard and employee list with search
- Add and edit employees
- Idle timeout handling
- Form validation with Formik

## Tech Stack

- React (Create React App)
- Tailwind CSS
- Formik
- Zustand
- Axios
- JWT authentication
- Backend: ASP.NET Core Web API (see link below)

## Project Structure

```
src/
  components/   reusable UI components
  context/      auth context
  hooks/        custom hooks (useEmployees, useEmployeeSearch)
  models/       data models
  pages/        Login, Register, Dashboard, Employees, etc.
  services/     API calls (api, employeeService, userService)
  store/        global state (useUserStore)
  utils/        helpers (token, Permission)
```

## Getting Started

1. Clone the repository
   ```bash
   git clone https://github.com/Manjeshks/employeeAPI-react.git
   cd employeeAPI-react
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. Set the backend API URL (create a `.env` file in the project root)
   ```
   REACT_APP_API_URL=http://localhost:5000
   ```
4. Start the app
   ```bash
   npm start
   ```
   Open http://localhost:3000 in your browser.

## Available Scripts

- `npm start` runs the app in development mode
- `npm run build` creates a production build
- `npm test` runs the tests

## Screenshots

_Add screenshots of the login page, dashboard and employee list here._

## Backend

The .NET Web API for this project: _add link after uploading the backend repo_

## Author

Manjesh K S
