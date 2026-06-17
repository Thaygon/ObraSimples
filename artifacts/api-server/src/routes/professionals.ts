import { eq } from "drizzle-orm";
import { Router, type IRouter } from "express";

import { db, professionalsTable } from "@workspace/db";
import { requireAuth } from "../middlewares/auth";

const router: IRouter = Router();

router.get("/professionals", requireAuth, async (req, res) => {
  const { category } = req.query as { category?: string };

  const rows = category
    ? await db
        .select()
        .from(professionalsTable)
        .where(eq(professionalsTable.profession, category))
        .orderBy(professionalsTable.rating)
    : await db.select().from(professionalsTable).orderBy(professionalsTable.rating);

  const professionals = rows.map((p) => ({
    id: String(p.id),
    name: p.name,
    profession: p.profession,
    rating: Number(p.rating),
    reviewCount: p.reviewCount,
    distance: "próximo",
    priceRange: p.priceRange,
    verified: p.verified,
    online: p.online,
    avatarColor: p.avatarColor,
    initials: p.initials,
    description: p.description,
    specialties: p.specialties,
    lat: Number(p.lat),
    lng: Number(p.lng),
    completedJobs: p.completedJobs,
    responseTime: p.responseTime,
    memberSince: p.memberSince,
  }));

  res.json(professionals);
});

export default router;
