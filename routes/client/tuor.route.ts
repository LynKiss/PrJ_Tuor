;
import { Router } from "express";
const router: Router = Router();

import * as controller from "../../controllers/client/tuor.controller";

router.get("/", controller.index);


export const tourRoutes: Router = router;
