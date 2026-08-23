import users from "@/data/users.json";
import { NextResponse } from "next/server";

export async function POST(req) {
    const body = await req.json();

    const user = users.find(
        (u) =>
            u.username === body.username &&
            u.password === body.password
    );

    if (!user) {
        return NextResponse.json(
            { success: false, message: "Invalid Credentials" },
            { status: 401 }
        );
    }

    return NextResponse.json({
        success: true,
        user: {
            username: user.username,
            role: user.role
        }
    });
}