import { Response } from "express";
import { statusCode } from "./constant";

export const postApiResponse = (res: Response) => {
  return res.json({
    success: true,
    statusCode: statusCode.CREATED,
    message: `created sucessfully`,
  });
};

export const unauthenticated = (res: Response) => {
  return res.json({
    success: false,
    statusCode: 401,
    message: "unauthenticate",
  });
};

export const unauthorized = (res: Response) => {
  return res.json({
    success: false,
    statusCode: 403,
    message: "not allowed to perform this action",
  });
};

export const notFound = (res: Response) => {
  return res.json({
    success: false,
    statusCode: 404,
    message: "resource not found",
  });
};

export const successResponseWithData = (res: Response, data: any) => {
  return res.json({
    success: true,
    statusCode: 200,
    message: "success",
    data: data,
  });
};
