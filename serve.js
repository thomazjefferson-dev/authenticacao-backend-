import "dotenv/config";
import express from "express";
import publicRoute from "./routes/public.js";
import privateRoute from "./routes/private.js";
import auth from "./middlewares/auth.js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/", publicRoute);
app.use("/", auth, privateRoute);

app.listen(3000, () => {
  console.log("servidor rodando 🚀");
});

// // mongodb+srv://thomaz:Vz90gmrFuvUvyANA@users.hlugeny.mongodb.net/users?appName=Users
