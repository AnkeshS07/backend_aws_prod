import "express";
import { CustomPayload } from "../middleware/auth";

declare module "express" {
  interface Request {
    user?: CustomPayload;
  }
}
