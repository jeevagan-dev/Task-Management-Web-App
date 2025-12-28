import express from "express";
import { goal,Check,getCalender,getUserGoals, getSpecificGoal } from "../controllers/goal.js";
import auth from "../middleware/auth.js";


const routes = express.Router();

routes.post("/goals/create",auth,goal);
routes.post("/goals/:goalId/checkin",auth,Check);
routes.post("/goals",auth,getUserGoals);
routes.post("/goals/specific",auth,getSpecificGoal);
routes.get("/goals/:goalId",auth,getCalender);


export default routes;