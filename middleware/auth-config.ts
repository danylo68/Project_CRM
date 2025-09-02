
import * as jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

interface DecodedToken {
  userId: string;
}

interface AuthRequest extends Request {
  auth: {
    userId: string;
  };
}



export const auth = (req: AuthRequest, res: Response, next: NextFunction): void => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
if (!token) {
             res.status(401).json({  message: 'Authentication required: No token provided' });
             return;
        }
        const decodedToken = jwt.verify(token, 'RANDOM_TOKEN_SECRET') as DecodedToken;
        
        const userId = decodedToken.userId;
        req.auth = {
            userId: userId
        };
        next();
    } catch (error: any) {
        res.status(401).json({ error: error.message|| 'Authentication required: Invalid token' });
    }
};

  