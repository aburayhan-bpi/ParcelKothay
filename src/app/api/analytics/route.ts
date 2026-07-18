import { NextResponse } from "next/server";
import { Redis } from "@upstash/redis";

// Initialize Redis. It will automatically look for UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN in .env
const redis = Redis.fromEnv();

export async function GET() {
  try {
    const now = Date.now();
    // Remove any user who hasn't pinged in the last 20 seconds
    const cutoff = now - 20 * 1000;
    await redis.zremrangebyscore("parcelkothay_active_users", "-inf", cutoff);

    // Count how many users are left in the active set
    const activeUsers = await redis.zcard("parcelkothay_active_users");

    // Get the total visits counter
    const totalVisits = await redis.get<number>("parcelkothay_total_visits") || 0;

    // Get today's visits counter
    const todayDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date());
    const todayVisits = await redis.get<number>(`parcelkothay_visits_${todayDate}`) || 0;

    return NextResponse.json({
      success: true,
      activeUsers,
      totalVisits,
      todayVisits,
    });
  } catch (error) {
    console.error("Analytics GET Error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch analytics" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, visitorId } = body;

    if (!visitorId) {
      return NextResponse.json({ success: false, message: "Visitor ID required" }, { status: 400 });
    }

    if (action === "ping") {
      // User is currently on the site. Update their timestamp.
      await redis.zadd("parcelkothay_active_users", {
        score: Date.now(),
        member: visitorId,
      });
      return NextResponse.json({ success: true });
    }

    if (action === "visit") {
      // Get today's date in Bangladesh timezone
      const todayDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date()); // Returns YYYY-MM-DD
      
      // Increment both total visits and today's visits
      await redis.incr("parcelkothay_total_visits");
      await redis.incr(`parcelkothay_visits_${todayDate}`);
      
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: false, message: "Invalid action" }, { status: 400 });

  } catch (error) {
    console.error("Analytics POST Error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to process analytics" },
      { status: 500 }
    );
  }
}
