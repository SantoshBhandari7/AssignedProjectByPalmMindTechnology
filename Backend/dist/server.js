"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const db_config_1 = require("./config/db.config");
const env_config_1 = __importDefault(require("./config/env.config"));
const port = env_config_1.default.port;
const DB_URI = env_config_1.default.db_uri;
(0, db_config_1.connectDB)(DB_URI);
app_1.default.listen(port, () => {
    console.log(`Server is running at port:${port}`);
});
