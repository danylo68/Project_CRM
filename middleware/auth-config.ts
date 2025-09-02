
import * as bcrypt from 'bcrypt';
import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();


// module.exports = (req, res, next) => {
//     try {
//         const token = req.headers.authorization.split(' ')[1];
//         const decodedToken = jwt.verify(token, 'RANDOM_TOKEN_SECRET');
//         const userId = decodedToken.userId;
//         req.auth = {
//             userId: userId
//         };
//         next();
//     } catch (error) {
//         res.status(401).json({ error });
//     }
// };

export const auth = async (req: Request, res:Response ) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email et mot de passe requis" });
    }

    const existingUser = await prisma.user.findUnique({where: email });
    if (existingUser) {
      return res.status(409).json({ message: "Email déjà utilisé" });
    }

    const hash = await bcrypt.hash(password, 12);
    await prisma.user.create({ data: { email, password: hash } });


    res.status(201).json({ message: "Utilisateur créé !" });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ message: "Erreur serveur lors de la création utilisateur" });
  }
};

