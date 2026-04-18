import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./Config/DB_Connector.js";
import { router as commonRoute } from "./Routes/commonRoute.js";

const app = express();
const _port = process.env.PORT || 3500;

app.use(express.json());
app.use(cors());

app.use("/api", commonRoute);
connectDB();

const server = app.listen(_port, () =>
  console.log(`>>>[01] Server is up successfuly on port:${_port}`),
);
server.on("error", (error) =>
  console.log(`>>>[-01] Server failed to start, error:${error.message}`),
);
