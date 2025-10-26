import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  route("auth/login", "routes/auth/login.jsx"),
  route("auth/signup", "routes/auth/signup.jsx"),
  route("/dashboard", "routes/dashboard.jsx"),
//   route("/tickets", "routes/ticket.jsx"),
];
