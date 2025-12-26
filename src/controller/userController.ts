import { user } from "../model/indexModel";
import { Request, Response } from "express";
import {
  notFound,
  postApiResponse,
  successResponseWithData,
} from "../utils/responseStatus";
import { statusCode } from "../utils/constant";
import { signUserToken } from "../utils/helper";

export const createUser = async (req: Request, res: Response) => {
  try {
    const { email, password, role } = req.body;

    const createUser = await user.create({ email, password, role });

    if (createUser) {
      return postApiResponse(res);
    }
  } catch (err) {
    const error = err as Error;
    return res.json({
      status: statusCode.SERVER_ERROR,
      message: error.message,
    });
  }
};

export const loginUser = async (req: Request, res: Response) => {
  try {
    const reqUser = req.body;

    const findUser = await user.findOne({ email: reqUser.email });

    if (!findUser) {
      return notFound(res);
    }

    const token = signUserToken({
      userId: findUser._id,
      role: findUser.role,
    });

    const updatedRes = await user.findByIdAndUpdate(
      { _id: findUser._id },
      {
        token: token,
      },
      { new: true, projection: { __v: 0, password: 0 } }
    );

    return successResponseWithData(res, updatedRes);
  } catch (err) {
    const error = err as Error;
    return res.json({
      status: statusCode.SERVER_ERROR,
      message: error.message,
    });
  }
};


export const getAllUsers = async (req: Request, res: Response) => {
  try {

    const findUsers = await user.find();

    if (!findUsers) {
      return notFound(res);
    }

    return successResponseWithData(res, findUsers);
  } catch (err) {
    const error = err as Error;
    return res.json({
      status: statusCode.SERVER_ERROR,
      message: error.message,
    });
  }
};
