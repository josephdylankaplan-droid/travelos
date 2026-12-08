
import { NextResponse } from "next/server";

export async function GET() {
  const destinations = [
    {
      city: "Da Nang",
      country: "Vietnam",
      trend: "Rising",
      category: "Beach & Digital Nomad",
      score: 94
    },
    {
      city: "Tbilisi",
      country: "Georgia",
      trend: "Rising",
      category: "Culture & Lifestyle",
      score: 91
    },
    {
      city: "Bali",
      country: "Indonesia",
      trend: "Popular",
      category: "Nature & Wellness",
      score: 89
    },
    {
      city: "Tirana",
      country: "Albania",
      trend: "Emerging",
      category: "Urban Tourism",
      score: 86
    },
    {
      city: "Medellin",
      country: "Colombia",
      trend: "Emerging",
      category: "Digital Nomad",
      score: 84
    }
  ];

  return NextResponse.json({
    success: true,
    platform: "TravelOS",
    description: "Global Tourism Intelligence",
    updatedAt: new Date().toISOString(),
    total: destinations.length,
    destinations
  });
}
