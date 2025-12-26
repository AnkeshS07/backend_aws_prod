import express from "express";
import "dotenv/config";
import { mongodb } from "./config/mongodb";
import user from "./routes/userRoutes";

const app = express();
const port = process.env.PORT;
app.use(express.json());
app.use("/api", user);
if (process.env.dbSetup === "MONGODB") {
  mongodb();
}

app.listen(port || 3000, () => {
  console.log(`server is running on ${port}`);
});
