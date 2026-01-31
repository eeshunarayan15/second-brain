//authRoutes.ts
import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UserModel } from '../model/userSchema';
const router = express.Router();
import { authMiddleware } from '../middleware/authMiddleware';
import { AuthenticatedRequest } from '../types/AuthenticatedRequest';


router.post('/signup', async (req, res) => {
    try {
        const { username, password } = req.body;
if (!username || !password) {
  return res
    .status(400)
    .json({ message: "Username and password are required" });
}

if (password.length < 6) {
  return res
    .status(400)
    .json({ message: "Password must be at least 6 characters long" });
}
        const existingUser = await UserModel.findOne({ username });
        if (existingUser) {
          return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new UserModel({
            username,
            password: hashedPassword
        });
        await newUser.save();
        const token = jwt.sign(
          { userId: newUser._id.toString(), username: newUser.username },
          process.env.JWT_SECRET!,
          { expiresIn: "24h" }
        );
        res.status(201).json({ message: "User created successfully", token });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error" });

    }


})
router.post('/signin', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }


  try {

    const user = await UserModel.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: "Invalid username or password" });
    }
    if (user) {
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid username or password" });
      }
      const token = jwt.sign(
        { userId: user._id, username: user.username },
        process.env.JWT_SECRET!,
        { expiresIn: "24h" }
      );

      return res.status(200).json({
        message: "Sign-in successful",
        token,
        user: {
          userId: user._id,
          username: user.username
        }
      });
    }
    
  } catch (error) {
    console.error("Error during sign-in:", error);
    return res.status(500).json({ message: "Internal Server Error" });
    
  }

})

export default router