# Lab 11: Employee Management System

React, TypeScript and Bootstrap front end for Kelaniya Care Hospital.

## Run

Use Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

Open http://localhost:3000. On Windows PowerShell, use `npm.cmd` if script execution is disabled.

## Features

- Eight sample employees across five departments.
- Department filtering and an All departments option.
- Row selection, deletion and a dismissible alert naming the removed employee.
- Employee count, empty-list message and responsive Bootstrap layout.

Data is kept in React state. Reloading restores the sample employees. This lab has no backend or database.

## Checks

```sh
npm run build
npm run lint
npm test
```

The browser tests use locally installed Chrome when available. Otherwise run `npx playwright install chromium` first, or set `CHROME_PATH` to a Chrome executable. Tests cover filtering, selection, deletion, alerts, empty states, mobile layout and the component exercises. Screenshots and observations are saved to `../screenshots/`.

## Files

```text
src/
  components/
    AlertBox.tsx
    ListEmployeeComponent.tsx
    ListGroup.tsx
  data/employees.ts
  types/Employee.ts
  App.tsx
  index.css
  main.tsx
```

`App` owns the employees, selected department and removal message. `ListGroup` and `ListEmployeeComponent` keep their own selection state. The filtered employees are calculated from the current state.

## Component exercises

With the development server running, open `/lab-evidence/?mode=bootstrap`. Other modes are `missing-key`, `empty`, `events`, `children`, `independent` and `bubbling`. These are temporary lab exercises. The missing-key example deliberately produces React's warning. The final application uses stable keys. Vite's production build includes the main application only.

The event comparison test temporarily removes `stopPropagation()` from the served development module in the browser. The submitted source file is kept unchanged.
