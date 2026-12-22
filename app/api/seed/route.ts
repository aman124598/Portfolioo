import { NextResponse } from "next/server"
import { getAuthUser } from "@/lib/auth"
import seed from "@/lib/seed.cjs"

export async function POST() {
  if (!await getAuthUser()) return NextResponse.json({error:"Unauthorized"}, {status:401})
  return NextResponse.json(await seed())
}
