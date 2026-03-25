import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import fileUpload from "express-fileupload";
import path from "path";
import connectDb from "./config/db.js";
import userroutes from "./routes/userroutes.js";
import slidebar from "./routes/slidebar.js";
import errorHandler from "./middleware/errormiddleware.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use(fileUpload());

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.get("/", (req, res) => res.send("API is running..."));
app.use("/users", userroutes);
app.use("/slidebars", slidebar);

app.use(errorHandler);

connectDb();
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));