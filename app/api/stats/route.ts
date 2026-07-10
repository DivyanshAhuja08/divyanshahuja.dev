import { NextResponse } from "next/server";

interface PlatformProfile {
  platform: string;
  userStats: {
    currentRating?: number | null;
    maxRating?: number | null;
    contestBadgeName?: string | null;
  };
  totalQuestionStats?: {
    totalQuestionCounts?: number | null;
  };
  dailyActivityStatsResponse?: {
    submissionCalendar?: Record<string, number> | null;
    maxStreak?: number | null;
    totalActiveDays?: number | null;
    activeYears?: number[] | null;
  };
}

// Force dynamic so Next.js never pre-renders/caches this route at build time
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const res = await fetch("https://api.codolio.com/profile?userKey=ypVw6hwn", {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        "Origin": "https://codolio.com",
        "Referer": "https://codolio.com/",
        "Accept": "application/json",
      },
      // No cache — always fetch fresh data from Codolio
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`Codolio API responded with status ${res.status}`);
    }

    const payload = await res.json();
    const data = payload.data;

    if (!data || !data.platformProfiles || !data.platformProfiles.platformProfiles) {
      throw new Error("Invalid Codolio profile payload structure");
    }

    const profiles: PlatformProfile[] = data.platformProfiles.platformProfiles;

    // Extract stats for each platform
    const leetcode = profiles.find((p) => p.platform === "leetcode");
    const codeforces = profiles.find((p) => p.platform === "codeforces");
    const codechef = profiles.find((p) => p.platform === "codechef");
    const geeksforgeeks = profiles.find((p) => p.platform === "geeksforgeeks");
    const codestudio = profiles.find((p) => p.platform === "codestudio");

    const lcStats = {
      current: leetcode?.userStats?.currentRating ?? 1920,
      max: leetcode?.userStats?.maxRating ?? 1982,
      badge: leetcode?.userStats?.contestBadgeName ?? "Knight",
      solved: leetcode?.totalQuestionStats?.totalQuestionCounts ?? 1053,
    };

    const cfStats = {
      current: codeforces?.userStats?.currentRating ?? 1266,
      max: codeforces?.userStats?.maxRating ?? 1445,
      solved: codeforces?.totalQuestionStats?.totalQuestionCounts ?? 231,
    };

    const ccStats = {
      current: codechef?.userStats?.currentRating ?? 1459,
      max: codechef?.userStats?.maxRating ?? 1485,
      solved: codechef?.totalQuestionStats?.totalQuestionCounts ?? 40,
    };

    const gfgSolved = geeksforgeeks?.totalQuestionStats?.totalQuestionCounts ?? 451;
    const csSolved = codestudio?.totalQuestionStats?.totalQuestionCounts ?? 124;

    const totalSolved = lcStats.solved + cfStats.solved + ccStats.solved + gfgSolved + csSolved;

    // ── MERGE SUBMISSION CALENDARS FROM ALL PLATFORMS FOR COMBINED ACTIVITY ──
    const combinedCalendar: Record<string, number> = {};
    profiles.forEach((p) => {
      if (p.dailyActivityStatsResponse?.submissionCalendar) {
        const cal = p.dailyActivityStatsResponse.submissionCalendar;
        Object.entries(cal).forEach(([tsSecStr, count]) => {
          const date = new Date(Number(tsSecStr) * 1000);
          date.setUTCHours(0, 0, 0, 0); // Normalize to UTC midnight
          const midnightTs = Math.floor(date.getTime() / 1000);
          combinedCalendar[String(midnightTs)] = (combinedCalendar[String(midnightTs)] || 0) + count;
        });
      }
    });

    const activeDays = Object.keys(combinedCalendar).length || 607;

    // Extract unique active years
    const activeYearsSet = new Set<number>();
    Object.keys(combinedCalendar).forEach((tsStr) => {
      const year = new Date(Number(tsStr) * 1000).getUTCFullYear();
      activeYearsSet.add(year);
    });
    if (activeYearsSet.size === 0) {
      [2024, 2025, 2026].forEach(y => activeYearsSet.add(y));
    }
    const activeYears = Array.from(activeYearsSet).sort((a, b) => b - a);

    // Group submission counts by month-year
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthlyActivity: Record<string, number> = {};
    Object.entries(combinedCalendar).forEach(([tsStr, count]) => {
      const d = new Date(Number(tsStr) * 1000);
      const y = d.getUTCFullYear();
      const mStr = monthNames[d.getUTCMonth()];
      const key = `${y}-${mStr}`;
      monthlyActivity[key] = (monthlyActivity[key] || 0) + count;
    });

    // Process submission calendar heatmap for the last 53 weeks (371 days)
    const today = new Date();
    today.setUTCHours(12, 0, 0, 0);

    const WEEKS = 53;
    const DAYS = 7;
    const TOTAL_CELLS = WEEKS * DAYS;
    const heatmap: number[] = [];

    for (let i = 0; i < TOTAL_CELLS; i++) {
      const daysAgo = TOTAL_CELLS - 1 - i;
      const targetDate = new Date(today.getTime());
      targetDate.setDate(today.getDate() - daysAgo);
      targetDate.setUTCHours(0, 0, 0, 0);

      const timestampSec = Math.floor(targetDate.getTime() / 1000);

      let count = 0;
      if (combinedCalendar[String(timestampSec)]) {
        count = combinedCalendar[String(timestampSec)];
      } else {
        // Fallback for minor timezone offsets (±12 hours)
        for (const key of Object.keys(combinedCalendar)) {
          const diff = Math.abs(Number(key) - timestampSec);
          if (diff < 43200) {
            count = combinedCalendar[key];
            break;
          }
        }
      }
      heatmap.push(count);
    }

    // Calculate max streak from real calendar data
    const sortedTimestamps = Object.keys(combinedCalendar)
      .map(Number)
      .sort((a, b) => a - b);

    let maxStreak = 0;
    let currentStreak = 0;
    let prevTimestamp: number | null = null;

    sortedTimestamps.forEach((ts) => {
      if (prevTimestamp === null) {
        currentStreak = 1;
      } else {
        const diffDays = (ts - prevTimestamp) / 86400;
        if (diffDays <= 1.1) {
          currentStreak++;
        } else if (diffDays > 1.1) {
          if (currentStreak > maxStreak) maxStreak = currentStreak;
          currentStreak = 1;
        }
      }
      prevTimestamp = ts;
    });
    if (currentStreak > maxStreak) maxStreak = currentStreak;

    const activeCount = heatmap.filter(c => c > 0).length;
    const consistencyRate = Number(((activeCount / TOTAL_CELLS) * 100).toFixed(1));

    return NextResponse.json(
      {
        totalSolved,
        activeDays,
        activeYears,
        monthlyActivity,
        maxStreak,
        consistencyRate,
        leetcode: lcStats,
        codeforces: cfStats,
        codechef: ccStats,
        heatmap,
      },
      {
        status: 200,
        headers: {
          // Allow CDN to cache for 5 minutes (300s), serve stale for up to 1 min while refreshing
          // Much shorter than before — keeps data fresh without hammering Codolio
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=60",
        },
      }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to fetch realtime stats";
    console.error("[Stats API Error]", err);
    return NextResponse.json(
      { error: true, message },
      { status: 500 }
    );
  }
}
