import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import "dotenv/config";
const salt = 10;
const jwtSecret = process.env.JWT_SECRET as string;
const rfrSecret = process.env.RFR_SECRET as string;

export const hashPassword = async (password: string) => {
  const hashpassword = await bcrypt.hash(password, salt);
  return hashpassword;
};

export const comparePassword = async (password: string, hash: string) => {
  const isMatch = await bcrypt.compare(password, hash);
  return isMatch;
};

export const signUserToken = (payload: any) => {
  const generateToken = jwt.sign(payload, jwtSecret, {
    expiresIn: "15min",
  });
  return generateToken;
};

export const signUserRefreshToken = (payload: any) => {
  const generateRfrToken = jwt.sign(payload, rfrSecret, {
    expiresIn: "7d",
  });
  return generateRfrToken;
};

export const verifyUserToken = (token: string) => {
  const decodedToken = jwt.verify(token, jwtSecret);
  console.log("decoded token :", decodedToken);
};
