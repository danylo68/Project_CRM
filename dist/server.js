"use strict";
// import http from 'http';
// import app from './app';
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// const PORT = process.env.PORT || 3000;
// const server = http.createServer(app);
// server.listen(PORT, () => {
//   console.log(`✅ Server listening on port ${PORT}`);
// });
// server.on('error', (error: NodeJS.ErrnoException) => {
//   if (error.code === 'EADDRINUSE') {
//     console.error(`❌ Port ${PORT} is already in use.`);
//     process.exit(1);
//   }
//   if (error.code === 'EACCES') {
//     console.error(`❌ Port ${PORT} requires elevated privileges.`);
//     process.exit(1);
//   }
//   throw error;
// });
const cluster_1 = __importDefault(require("cluster"));
const os_1 = __importDefault(require("os"));
const http_1 = __importDefault(require("http"));
const app_1 = __importDefault(require("./app"));
const PORT = process.env.PORT || 3000;
const numCPUs = os_1.default.cpus().length;
if (cluster_1.default.isPrimary) {
    console.log(`🧠 Master PID: ${process.pid}`);
    console.log(`🚀 Lancement de ${numCPUs} workers...`);
    for (let i = 0; i < numCPUs; i++) {
        cluster_1.default.fork();
    }
    cluster_1.default.on('exit', (worker, code, signal) => {
        console.warn(`⚠️ Worker ${worker.process.pid} mort. Relance...`);
        cluster_1.default.fork();
    });
}
else {
    const server = http_1.default.createServer(app_1.default);
    server.listen(PORT, () => {
        console.log(`✅ Worker PID: ${process.pid} écoute sur le port ${PORT}`);
    });
    server.on('error', (error) => {
        if (error.code === 'EADDRINUSE') {
            console.error(`❌ Port ${PORT} déjà utilisé.`);
            process.exit(1);
        }
        if (error.code === 'EACCES') {
            console.error(`❌ Port ${PORT} nécessite des privilèges élevés.`);
            process.exit(1);
        }
        throw error;
    });
}
9;
