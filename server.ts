// import http from 'http';
// import app from './app';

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

import cluster from 'cluster';
import os from 'os';
import http from 'http';
import app from './app';

const PORT = process.env.PORT || 3000;
const numCPUs = os.cpus().length;

if (cluster.isPrimary) {
  console.log(`🧠 Master PID: ${process.pid}`);
  console.log(`🚀 Lancement de ${numCPUs} workers...`);

  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  cluster.on('exit', (worker, code, signal) => {
    console.warn(`⚠️ Worker ${worker.process.pid} mort. Relance...`);
    cluster.fork();
  });

} else {
  const server = http.createServer(app);

  server.listen(PORT, () => {
    console.log(`✅ Worker PID: ${process.pid} écoute sur le port ${PORT}`);
  });

  server.on('error', (error: NodeJS.ErrnoException) => {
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
}9