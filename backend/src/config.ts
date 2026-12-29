const port = Number(process.env.PORT ?? 3001);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("PORT must be a valid TCP port");

export const config = {
  host: process.env.HOST ?? "127.0.0.1",
  port,
  haUrl: process.env.HA_URL?.replace(/\/$/, ""),
  haToken: process.env.SUPERVISOR_TOKEN ?? process.env.HA_TOKEN,
  requestTimeoutMs: 8000
};
