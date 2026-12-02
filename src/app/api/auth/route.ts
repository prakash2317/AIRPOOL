import { NextResponse } from "next/server";
import { dbRepository } from "@/lib/db/repository";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get("email") || "passenger1@airpool.in";

  const user = dbRepository.getUserByEmail(email);
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const { passwordHash, ...safeUser } = user;
  const notifications = dbRepository.getNotifications(user.id);

  return NextResponse.json({
    user: safeUser,
    notifications,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, email, password, name, phone, role = "PASSENGER" } = body;

    if (action === "switch-demo") {
      const demoEmail = email || "passenger1@airpool.in";
      const user = dbRepository.getUserByEmail(demoEmail);
      if (!user) {
        return NextResponse.json({ error: "Demo user not found" }, { status: 404 });
      }
      const { passwordHash, ...safeUser } = user;
      return NextResponse.json({ user: safeUser, success: true });
    }

    if (action === "login") {
      const user = dbRepository.getUserByEmail(email);
      if (!user || user.passwordHash !== password) {
        return NextResponse.json(
          { error: "Invalid email or password (Hint: demo password is 'demo123')" },
          { status: 401 }
        );
      }
      const { passwordHash, ...safeUser } = user;
      return NextResponse.json({ user: safeUser, success: true });
    }

    if (action === "register") {
      const existing = dbRepository.getUserByEmail(email);
      if (existing) {
        return NextResponse.json(
          { error: "A user with this email already exists" },
          { status: 400 }
        );
      }

      const newUser = dbRepository.createUser({
        email,
        passwordHash: password,
        name,
        phone,
        role,
        gender: body.gender || "Not specified",
        emergencyContact: body.emergencyContact || "",
        avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
          name
        )}`,
      });

      const { passwordHash, ...safeUser } = newUser;
      return NextResponse.json({ user: safeUser, success: true }, { status: 201 });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Auth failed" }, { status: 500 });
  }
}
