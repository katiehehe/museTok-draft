"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.helloWorld = void 0;
const https_1 = require("firebase-functions/v2/https");
const app_1 = require("firebase-admin/app");
(0, app_1.initializeApp)();
exports.helloWorld = (0, https_1.onRequest)((_req, res) => {
    res.json({ message: 'MuseTok Cloud Functions stub' });
});
//# sourceMappingURL=index.js.map