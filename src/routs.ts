import { Router } from "express";

import userControler from "./controler"
import middleware from "./middlewares/common";

const UserRouts: Router = Router(); 

UserRouts.post("/reg"  , userControler.userReg);
UserRouts.post("/login", userControler.userLogin);
UserRouts.get("/auth", middleware.checkAuth, middleware.checkBlock, userControler.updateToken);

UserRouts.get("/get"   , middleware.checkAuth, middleware.checkBlock, userControler.getUser);
UserRouts.get("/getall", middleware.checkAuth, middleware.checkBlock, userControler.getAllUsers);

UserRouts.get("/blockuser", middleware.checkAuth, middleware.checkBlock, userControler.blockUsrer);


const router: Router = Router();
router.use("/user", UserRouts);

export default router;