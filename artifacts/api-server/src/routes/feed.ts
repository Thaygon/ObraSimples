import { desc } from "drizzle-orm";
import { Router, type IRouter } from "express";

import { db, postsTable } from "@workspace/db";
import { requireAuth } from "../middlewares/auth";

const router: IRouter = Router();

router.get("/feed", requireAuth, async (req, res) => {
  const rows = await db
    .select()
    .from(postsTable)
    .orderBy(desc(postsTable.createdAt))
    .limit(50);

  const posts = rows.map((p) => ({
    id: String(p.id),
    professionalId: String(p.professionalId),
    professionalName: p.professionalName,
    profession: p.profession,
    avatarColor: p.avatarColor,
    initials: p.initials,
    description: p.description,
    imageGradient: [p.imageGradientFrom, p.imageGradientTo] as [string, string],
    likes: p.likes,
    comments: p.comments,
    timestamp: p.createdAt.toISOString(),
    liked: false,
    category: p.category,
  }));

  res.json(posts);
});

export default router;
