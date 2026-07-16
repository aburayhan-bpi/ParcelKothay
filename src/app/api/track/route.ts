/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const trackingNumber = searchParams.get("trackingNumber");

  if (!trackingNumber) {
    return NextResponse.json(
      { success: false, message: "Tracking number is required" },
      { status: 400 },
    );
  }

  try {
    console.log(`Fetching real tracking data for: ${trackingNumber}`);

    // Fetch directly from Cainiao Global Public API
    const response = await fetch(
      `https://global.cainiao.com/global/detail.json?mailNos=${trackingNumber}`,
      {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
          Accept: "application/json",
        },
        next: { revalidate: 0 },
      },
    );

    const data = await response.json();

    if (!data.success || !data.module || data.module.length === 0) {
      return NextResponse.json(
        { success: false, message: "Tracking information not found." },
        { status: 404 },
      );
    }

    const packageData = data.module[0];

    // Determine Status
    let statusKeyword = "In Transit";
    let progress = 50;

    const rawStatus = packageData.status?.toUpperCase() || "";
    if (rawStatus === "SIGN" || rawStatus === "DELIVERED") {
      statusKeyword = "Delivered";
      progress = 100;
    } else if (rawStatus === "DELIVERING") {
      statusKeyword = "Out for Delivery";
      progress = 75;
    } else if (rawStatus === "EXCEPTION") {
      statusKeyword = "Exception";
      progress = 50;
    } else if (packageData.detailList?.length > 0) {
      // It has left origin
      progress = 25;
    }

    // Format events
    const formattedEvents = (packageData.detailList || []).map((ev: any) => {
      // Determine event status keyword for the UI
      let eventStatus = "Update";
      const desc = ev.standerdDesc || ev.desc || "";
      if (
        desc.toLowerCase().includes("delivered") ||
        desc.toLowerCase().includes("sign")
      )
        eventStatus = "Delivered";
      else if (
        desc.toLowerCase().includes("out for delivery") ||
        desc.toLowerCase().includes("delivering")
      )
        eventStatus = "Out for Delivery";
      else if (desc.toLowerCase().includes("arrived"))
        eventStatus = "Arrived at Facility";
      else if (desc.toLowerCase().includes("customs")) eventStatus = "Customs";
      else if (
        desc.toLowerCase().includes("departed") ||
        desc.toLowerCase().includes("leaving")
      )
        eventStatus = "Departed Facility";

      return {
        status: eventStatus,
        description: desc,
        location: ev.timeZone || "System Update",
        time: ev.time
          ? new Date(ev.time).toISOString()
          : new Date().toISOString(),
      };
    });

    // Check if it's actually delivered based on the events (fallback)
    if (
      formattedEvents.length > 0 &&
      formattedEvents[0].status === "Delivered"
    ) {
      statusKeyword = "Delivered";
      progress = 100;
    }

    const finalResponse = {
      success: true,
      data: {
        trackingNumber: packageData.mailNo || trackingNumber.toUpperCase(),
        status: statusKeyword,
        progress: progress,
        originCountry: packageData.originCountry || "-",
        destinationCountry: packageData.destCountry || "-",
        shippingCarriers: [packageData.mailNoSource || "EXTERNAL"],
        timeInTransit: packageData.daysNumber
          ? packageData.daysNumber.replace(/[^0-9]/g, "") + " Days"
          : "-",
        events: formattedEvents,
      },
    };

    return NextResponse.json(finalResponse);
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch tracking data." },
      { status: 500 },
    );
  }
}
