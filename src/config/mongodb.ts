import mongoose from "mongoose";
export const mongodb = () => {
  mongoose
    .connect(process.env.MONGO_URI as string)
    .then(() => {
      console.log("connecting to mongodb");
    })
    .catch((err) => console.log(err.message));
};
