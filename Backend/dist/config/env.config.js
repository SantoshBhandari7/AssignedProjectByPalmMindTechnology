"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const Env_Config = {
    port: process.env.PORT,
    db_uri: process.env.DB_URI,
    node_env: process.env.NODE_ENV,
    jwt_secrete: process.env.JWT_SECRETE,
    jwt_expires_in: process.env.JWT_EXPIRES_IN,
    cookie_expiry: process.env.COOKIE_EXPIRY,
    allowedOrigins: process.env.ORIGINS,
};
exports.default = Env_Config;
