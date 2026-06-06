import winston from "winston";
import path from "path";

const { combine, timestamp, json, printf } = winston.format;
const logger = winston.createLogger({
  level: "info",
  format: combine(timestamp({ format: "YYYY-MM-DD HH:mm:ss" }), json()),
  transports: [
    new winston.transports.Console(),
    // new winston.transport.defaultMaxListeners({
    //   filename: path.join("./logs", "app.log"),
    // }),
    new winston.transports.File({
      filename: path.join("./logs", "app.log"),
    }),
    new winston.transports.File({
      filename: path.join("./logs", "error.log"),
      level: "error",
    }),
  ],
});

export default logger;
