import {Router, Response} from "express";
import {UserRequest} from "@consus/node-core";
import {isAdminUser, validateToken} from "../shared/user.middlewares";

export const meRouter = Router();

/**
 * Lo que el front necesita saber del usuario logueado. Por ahora, si es admin
 * (está en `ADMIN_USER_IDS`): decide si se muestra el backoffice.
 */
meRouter.get('', [validateToken], (req: UserRequest, res: Response) => {
    res.json({_id: req.user._id, isAdmin: isAdminUser(req.user._id)});
});
