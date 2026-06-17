import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { Router, type IRouter } from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";

import { db, usersTable } from "@workspace/db";

const router: IRouter = Router();

const AVATAR_COLORS = ["#1B4FD8", "#EC4899", "#10B981", "#F59E0B", "#8B5CF6", "#F97316"];

function randomColor() {
  return AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];
}

function makeInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase() || "U";
}

function jwtSecret() {
  const s = process.env.JWT_SECRET;
  if (!s) throw new Error("JWT_SECRET not set");
  return s;
}

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(1),
  password: z.string().min(6),
  userType: z.enum(["client", "provider"]),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

router.post("/auth/register", async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(422).json({ error: "Dados inválidos", details: parsed.error.flatten() });
    return;
  }

  const { name, email, phone, password, userType } = parsed.data;

  const existing = await db.select({ id: usersTable.id }).from(usersTable).where(eq(usersTable.email, email)).limit(1);
  if (existing.length > 0) {
    res.status(409).json({ error: "Este e-mail já está em uso" });
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const avatarColor = randomColor();
  const initials = makeInitials(name);

  const [user] = await db
    .insert(usersTable)
    .values({ name, email, phone, passwordHash, userType, avatarColor, initials })
    .returning();

  const token = jwt.sign({ sub: user.id, email: user.email }, jwtSecret(), { expiresIn: "30d" });

  res.status(201).json({
    token,
    user: {
      id: String(user.id),
      name: user.name,
      email: user.email,
      phone: user.phone,
      userType: user.userType,
      avatarColor: user.avatarColor,
      initials: user.initials,
      profession: user.profession ?? null,
    },
  });
});

router.post("/auth/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(422).json({ error: "Dados inválidos" });
    return;
  }

  const { email, password } = parsed.data;

  const [user] = await db.select().from(usersTable).where(eq(usersTable.email, email)).limit(1);
  if (!user) {
    res.status(401).json({ error: "E-mail ou senha incorretos" });
    return;
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    res.status(401).json({ error: "E-mail ou senha incorretos" });
    return;
  }

  const token = jwt.sign({ sub: user.id, email: user.email }, jwtSecret(), { expiresIn: "30d" });

  res.status(200).json({
    token,
    user: {
      id: String(user.id),
      name: user.name,
      email: user.email,
      phone: user.phone,
      userType: user.userType,
      avatarColor: user.avatarColor,
      initials: user.initials,
      profession: user.profession ?? null,
    },
  });
});

export default router;
