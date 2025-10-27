import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  route("auth/login", "routes/auth/login.jsx"),
  route("auth/signup", "routes/auth/signup.jsx"),
  route("/dashboard", "routes/dashboard.jsx"),
  route("/tickets", "routes/tickets/index.jsx"),
  route("tickets/create", "routes/tickets/create.jsx"),
  route("tickets/:id/edit", "routes/tickets/edit.jsx"),
];
