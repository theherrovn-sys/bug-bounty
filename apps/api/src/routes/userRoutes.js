import { Router } from "express";
import { getUsers, postUser } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/auth.js";
import { z } from "zod";
import { fail } from "../utils/response.js";

const createUserSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1).max(100).optional(),
  role: z.string().optional()
});

function validateCreateUser(req, res, next) {
  try {
    req.body = createUserSchema.parse(req.body);
    next();
  } catch (err) {
    return fail(res, "Invalid user data", 400);
  }
}

export const userRoutes = Router();
userRoutes.get("/", getUsers);
userRoutes.post("/", validateCreateUser, postUser);
