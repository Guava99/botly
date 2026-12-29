import {Router} from "express";
import {createBot,listBots} from " ../controllers/botController";
const botRouter=Router();
botRouter.use(requireAuth)
botRouter.get("/",listBots);
botRouter.post("/",createBot);
botRouter.get("/:id",getBot);
botRouter.delete("/:id",deleteBot);
export default botRouter