import { Router, type IRouter } from "express";
import authRouter from "./auth";
import feedRouter from "./feed";
import healthRouter from "./health";
import professionalsRouter from "./professionals";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(professionalsRouter);
router.use(feedRouter);

export default router;
