import express from "express";
import * as BillingCycle from "../api/billingCycle/billingCycleService.js";

export default function (server) {
  const router = express.Router();
  server.use("/api", router);

  router.get("/billingCycles/summary", BillingCycle.summary);
  router.get("/billingCycles/count", BillingCycle.count);
  router.get("/billingCycles", BillingCycle.getAll);
  router.get("/billingCycles/:id", BillingCycle.getById);
  router.post("/billingCycles", BillingCycle.create);
  router.put("/billingCycles/:id", BillingCycle.update);
  router.delete("/billingCycles/:id", BillingCycle.remove);
}
