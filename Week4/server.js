import { createClient } from "@supabase/supabase-js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import "dotenv/config";
const app = express();
const port = process.env.PORT;
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: " Server running fine!",
  });
});