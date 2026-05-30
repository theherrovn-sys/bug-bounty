import { Router } from "express";
import { search } from "../controllers/searchController.js";
import { fail } from "../utils/response.js";

function validateSearchQuery(req, res, next) {
  const q = req.query.q;
  if (q !== undefined && q !== null) {
    if (typeof q !== "string" || q.length > 500) {
      return fail(res, "Search query too long", 400);
    }
  }
  next();
}

export const searchRoutes = Router();
searchRoutes.get("/", validateSearchQuery, search);
