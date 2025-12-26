import mongoose from "mongoose";
import { hashPassword } from "../utils/helper";
import { roles } from "../utils/constant";
const userModel = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
      trim: true,
    },

    role: {
      type: String,
      enum: [roles.ADMIN, roles.USER],
      default: roles.USER,
    },

    token: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

userModel.pre("save", async function (next) {
  if (!this.isModified("password")) {
    next();
  } else {
    this.password = await hashPassword(this.password);
    next();
  }
});

const user = mongoose.model("User", userModel);
export default user;
