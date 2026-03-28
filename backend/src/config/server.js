import bodyParser from "body-parser";
import express from "express";
import allowCors from "./cors.js";

const server = express();

server.use(bodyParser.json());
server.use(bodyParser.urlencoded({ extended: true }));
server.use(allowCors);

export default server;
