// import User from "../models/user";
// import { Request, Response } from 'express';
// import * as bcrypt from 'bcrypt';
// import * as jwt from 'jsonwebtoken';
// import { PrismaClient } from '@prisma/client';
// const prisma = new PrismaClient();

import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {PrismaClient} from "@prisma/client";
const prisma = new PrismaClient();










//  export const signup = async (req: Request, res: Response) => {
//   try {
//     const hash = await bcrypt.hash(req.body.password, 10);
//     const user = await prisma.user.create({
//       data: { email: req.body.email, password: hash }
//     });
//     res.status(201).json({ message: 'Utilisateur créé !', userId: user.id });
//   } catch (err: error) {
//     const code = (err.code === 'P2002') ? 409 : 500;
//     res.status(code).json({ error: err.message });
//   }
// };


// export const signup = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { email, password } =  req.body;

//     if (!email || !password) {
//       res.status(400).json({ error: 'Email et mot de passe requis.' });
//       return;
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const user: User = await prisma.user.create({
//       data: {
//         email,
//         passwordHash: hashedPassword,
//       },
//     });

//     res.status(201).json({
//       message: '✅ Utilisateur créé avec succès.',
//       userId: user.id,
//     });

//   } catch (err: unknown) {
//     if (
//      err as Error
//     ) {
//       res.status(409).json({ error: '❌ Email déjà utilisé.' });
//     } else if (err instanceof Error) {
//       res.status(500).json({ error: err.message });
//     } else {
//       res.status(500).json({ error: '❌ Erreur inconnue.' });
//     }
//   }
// };

// src/controllers/auth.ts


export const signup = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body as { email: string; password: string };

    if (!email || !password) {
      res.status(400).json({ message: 'Email et mot de passe requis' });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({ data: { email, passwordHash: hashedPassword } });

    res.status(201).json({ message: 'Utilisateur créé !', userId: user.id });
  } catch (err: any) {
    const code = err?.code === 'P2002' ? 409 : 500;
    res.status(code).json({ error: err.message });
  }
};



export const login = async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findUnique({ where: { email: req.body.email } });
    if (!user || !(await bcrypt.compare(req.body.password, user.passwordHash))) {
      return res.status(401).json({ error: 'Identifiants incorrects' });
    }
    if(!process.env.TOKEN_SECRET){
      throw new Error("TOKEN_SECRET is not defined");
    }
    const token = jwt.sign({ userId: user.id }, process.env.TOKEN_SECRET, { expiresIn: '24h' });
    res.status(200).json({ userId: user.id, token });
  } catch (err) {
    if(err instanceof Error){
      res.status(500).json({ error: err.message });
    } else {
      res.status(500).json({ error: '❌ Erreur inconnue.' });
    }
  
  }
};

