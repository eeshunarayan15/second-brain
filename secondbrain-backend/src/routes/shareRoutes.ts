import express from "express";
import { linkModel } from "../model/linkSchema";
import { authMiddleware } from "../middleware/authMiddleware";
import { AuthenticatedRequest } from "../types/AuthenticatedRequest";
import { random } from "../utils/utils";
import { ContentModel } from "../model/contentSchema";
import { UserModel } from "../model/userSchema";
const router = express.Router();

router.post(
  "/share",
  authMiddleware,
  async (req: AuthenticatedRequest, res) => {
    try {
      const userId = req.user?.userId;
      if (!userId) return res.status(401).json({ message: "Unauthorized" });

      const existing = await linkModel.findOne({ userId });
      if (existing) await existing.deleteOne(); // remove old if needed

      const newShare = new linkModel({
        hash: random(10),
        userId,
        unique: true,
      });

      const saved = await newShare.save();
      return res.status(201).json({ message: "Share created", share: saved });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: "Server error" });
    }
  }
);

router.get("/brain/:shareLink", async (req, res) => {
  const shareLink = req.params.shareLink;

  try {
    const share = await linkModel.findOne({ hash: shareLink });

    if (!share) {
      return res.status(404).json({ message: "Share not found" });
    }
    const content = await ContentModel.findOne({ userId: share.userId });
    if (!content) {
      return res
        .status(404)
        .json({ message: "Content not found for this share" });
    }

    const user = await UserModel.findOne({
      userId: content.userId,
    });

    return res.status(200).json({
      share,
      content,
      user: {
        username: user?.username, // expose only safe fields
      },
    });
  } catch (error) {
    console.error("Error fetching share:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});
router.delete(
  "/share",
  authMiddleware,
  async (req: AuthenticatedRequest, res) => {
    try {
      const userId = req.user?.userId;
      if (!userId) return res.status(401).json({ message: "Unauthorized" });

      await linkModel.deleteOne({ userId });
      return res.status(200).json({ message: "Share link deleted" });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: "Server error" });
    }
  }
);

export default router;
