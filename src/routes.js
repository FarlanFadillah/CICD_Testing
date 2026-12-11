import express from "express";
import authRouter from "./modules/auth/auth.router.js";

const router = express.Router();

const defaultRoutes = [
  {
    path: "/auth",
    router: authRouter,
  },
];

defaultRoutes.forEach((val) => {
  router.use(val.path, val.router);
});

export default router;
