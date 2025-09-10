"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.log = void 0;
const log = (msg) => {
    console.log(`[${new Date().toISOString()}] ${msg}`);
};
exports.log = log;
