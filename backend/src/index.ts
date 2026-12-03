import { createApp } from "./app";

const port = Number(process.env.PORT ?? 4000);
const allowedOrigins = (process.env.CORS_ORIGIN ?? "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

// Render requires binding to 0.0.0.0 and the PORT it provides.
createApp(allowedOrigins).listen(port, "0.0.0.0", () => {
  console.log(`API listening on port ${port}. Allowed origins: ${allowedOrigins.join(", ")}`);
});
