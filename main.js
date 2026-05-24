import express from "express";
import path from "path";
import fs from "fs";
//import multer from "multer";
import dotenv from "dotenv";
import { engine } from "express-handlebars";
//import session from 'express-session';
import { fileURLToPath } from "url";
dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();


const VIEWS_DIR = path.join(__dirname, "views");
const PARTIALS_DIR = path.join(VIEWS_DIR, "partials");
const PUBLIC_DIR = path.join(__dirname, "public");

app.engine("html", engine({ extname: ".html", defaultLayout: false, partialsDir: PARTIALS_DIR }));
app.set("view engine", "html");
app.set("views", VIEWS_DIR);

app.get("/", (req, res) => {
    res.render("index");
});
if (!process.env.VERCEL && !process.env.NOW_REGION) {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server running: http://localhost:${PORT}`);
       //console.log(`Database: ${DB_PATH}`);
    });
}

export default app;