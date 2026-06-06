import morgan from "morgan";
import logger from "./logger.js";
import { response } from "express";
const morganMiddleware = morgan(
  (tokens, req, res) => {
    return JSON.stringify({
      method: tokens.method(req, res), // these are for the http Methods you use e.g GET, POST...
      url: tokens.url(req, res), // Request URL
      status: tokens.status(req, res), // Response status code (200, 404)
      responseTime: `${tokens["response-time"](req, res)}ms`, // How long the response took
      userAgent: tokens["user-agent"](req, res), // Client infor
    });
  },
  {
    stream: { write: (message) => logger.info(message.trim()) }, //Pipes Morgan output to your WInston logger
  },
);
export default morganMiddleware;
