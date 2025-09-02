import express, { Request, Response, NextFunction } from 'express';
const app = express();
require("dotenv").config();
 process.env.DATABASE_URL

//  const userRoutes = require("./routes/user.route")
import userRoutes from './routes/user.route.js'; 

app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
    next();
  });

app.use(express.json());
app.use('/api/auth', userRoutes);

export default app;
