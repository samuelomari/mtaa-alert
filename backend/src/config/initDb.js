import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pool } from "./db.js";
const here = path.dirname(fileURLToPath(import.meta.url));
const sql = fs.readFileSync(path.resolve(here, "../../sql/schema.sql"), "utf8");
try { await pool.query(sql); console.log("MtaaAlert database schema is ready."); } catch (error) { console.error("Database initialisation failed:", error.message); process.exitCode = 1; } finally { await pool.end(); }
