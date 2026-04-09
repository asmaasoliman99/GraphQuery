import { promisify } from "util";
import jwt from "jsonwebtoken";

export async function checkAuth(req) {
  try {
    let token = "";
    const authHeader = req.headers.authorization || req.headers.Authorization;

    if (authHeader) {
      token = authHeader.replace(/Bearer/gi, "").trim();
    }

    if (!token) return null;

    const decoded = await promisify(jwt.verify)(token, "secret_key");
    return decoded; 
  } catch (err) {
    console.log("Auth Error Details:", err.message); 
    return null; 
  }
} 


