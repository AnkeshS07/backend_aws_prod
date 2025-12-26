import jwt, { JwtPayload } from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";
import { user } from "../model/indexModel";
import { notFound } from "../utils/responseStatus";

const JWT_SECRET = process.env.JWT_SECRET as string;

interface customPayload extends JwtPayload {
  userId: string;
  role: string;
}

const auth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization;

    if (!token) {
      return notFound(res);
    }

    const seprateToken = token?.split(" ")[1];
    let verifyUser = jwt.verify(seprateToken, JWT_SECRET) as customPayload;
    const findUser = await user.findById({ _id: verifyUser.userId });

    if (findUser) {
      req.user = verifyUser;
      next();
    } else {
      return notFound(res);
    }
  } catch (err) {
    const error = err as Error;
    return res
      .status(500)
      .send({ success: false, statusCode: 500, message: error.message });
  }
};

export default auth;
