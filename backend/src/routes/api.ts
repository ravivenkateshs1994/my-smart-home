import { Router } from "express";
import { callService, checkHaConnection, getState, getStates } from "../home-assistant/client.js";

export const apiRouter = Router();
apiRouter.get("/health", (_req, res) => res.json({
  status: "ok", service: "my-smart-home-backend", timestamp: new Date().toISOString()
}));
apiRouter.get("/home-assistant/status", async (_req, res, next) => {
  try { res.json({ connected: await checkHaConnection() }); } catch (error) { next(error); }
});
apiRouter.get("/home-assistant/states", async (_req, res, next) => {
  try { res.json(await getStates()); } catch (error) { next(error); }
});
apiRouter.get("/home-assistant/states/:entityId", async (req, res, next) => {
  if (!/^[a-z0-9_]+\.[a-z0-9_]+$/i.test(req.params.entityId)) {
    res.status(400).json({ error: "Invalid entity ID" }); return;
  }
  try { res.json(await getState(req.params.entityId)); } catch (error) { next(error); }
});
apiRouter.post("/home-assistant/services/:domain/:service", async (req, res, next) => {
  const { entity_id, service_data } = req.body ?? {};
  if (typeof entity_id !== "string" || (service_data !== undefined &&
      (typeof service_data !== "object" || service_data === null || Array.isArray(service_data)))) {
    res.status(400).json({ error: "A valid entity_id and optional service_data object are required" }); return;
  }
  try {
    const result = await callService(req.params.domain, req.params.service, entity_id, service_data ?? {});
    res.json({ success: true, result });
  } catch (error) { next(error); }
});
