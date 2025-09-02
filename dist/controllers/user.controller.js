"use strict";
// import User from "../models/user";
// import { Request, Response } from 'express';
// import * as bcrypt from 'bcrypt';
// import * as jwt from 'jsonwebtoken';
// import { PrismaClient } from '@prisma/client';
// const prisma = new PrismaClient();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.signup = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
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
const signup = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            res.status(400).json({ message: 'Email et mot de passe requis' });
            return;
        }
        const hashedPassword = await bcrypt_1.default.hash(password, 12);
        const user = await prisma.user.create({ data: { email, passwordHash: hashedPassword } });
        res.status(201).json({ message: 'Utilisateur créé !', userId: user.id });
    }
    catch (err) {
        const code = err?.code === 'P2002' ? 409 : 500;
        res.status(code).json({ error: err.message });
    }
};
exports.signup = signup;
const login = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({ where: { email: req.body.email } });
        if (!user || !(await bcrypt_1.default.compare(req.body.password, user.passwordHash))) {
            return res.status(401).json({ error: 'Identifiants incorrects' });
        }
        if (!process.env.TOKEN_SECRET) {
            throw new Error("TOKEN_SECRET is not defined");
        }
        const token = jsonwebtoken_1.default.sign({ userId: user.id }, process.env.TOKEN_SECRET, { expiresIn: '24h' });
        res.status(200).json({ userId: user.id, token });
    }
    catch (err) {
        if (err instanceof Error) {
            res.status(500).json({ error: err.message });
        }
        else {
            res.status(500).json({ error: '❌ Erreur inconnue.' });
        }
    }
};
exports.login = login;
