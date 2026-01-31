import express from 'express';
import { ContentModel } from '../model/contentSchema';
import { authMiddleware } from '../middleware/authMiddleware';
import { AuthenticatedRequest } from '../types/AuthenticatedRequest';
const router = express.Router();


router.post("/content", authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
  const { title, link, type } = req.body;

  // ✅ Fix: Check if types is missing
  if (!title || !link || !type) {
    return res
      .status(400)
      .json({ message: "Title, link, and types are required." });
  }

    const userId = req.user?.userId; 

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized. No user found." });
    }

    const newContent = new ContentModel({
      title,
      link,
     type, // optional, can be an array of ObjectIds
      userId,
    });

    const savedContent = await newContent.save();

    return res.status(201).json({
      message: "Content created successfully",
      data: savedContent,
    });
  } catch (error) {
    console.error("Error creating content:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});


router.get("/content", authMiddleware, async (req:AuthenticatedRequest, res) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ message: "Unauthorized. No user found." });
    }
    const data = await ContentModel.find({ userId });
        return res.status(200).json({
          message: "Content fetched successfully",
          data: data,
        });
    
  } catch (error) {
    console.error("Error fetching content:", error);
    return res.status(500).json({ message: "Internal server error" });
    
  }

});
router.delete("/api/v1/content", async (req, res) => { });


  

export default router;
  
