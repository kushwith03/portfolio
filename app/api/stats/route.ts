import { NextResponse } from "next/server";

export const revalidate = 1800; // Cache for 30 minutes

export async function GET() {
  try {
    const githubStats = {
      public_repos: 22,
      followers: 3,
      languages: [
        { name: "Java", percentage: 42, color: "#f89820" },
        { name: "JavaScript / Node", percentage: 32, color: "#f7df1e" },
        { name: "Python", percentage: 16, color: "#3776ab" },
        { name: "TypeScript", percentage: 10, color: "#3178c6" },
      ],
      recent_repos: [
        {
          name: "Autonomous-Vehicle",
          language: "Python",
          description: "End-to-end perception & deep autoencoder simulation in CARLA",
          url: "https://github.com/kushwith03/Autonomous-Vehicle",
        },
        {
          name: "ai-resume-builder",
          language: "JavaScript",
          description: "Dynamic AI resume generator with Gemini API & PDF export",
          url: "https://github.com/kushwith03/ai-resume-builder",
        },
        {
          name: "blogspace",
          language: "Node.js",
          description: "MVC-based REST API platform with PostgreSQL & JWT auth",
          url: "https://github.com/kushwith03/blogspace",
        },
        {
          name: "portfolio",
          language: "TypeScript",
          description: "Production Next.js 14 engineering showcase & AI assistant",
          url: "https://github.com/kushwith03/portfolio",
        },
      ],
    };

    // Attempt live fetch from GitHub API with graceful timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);
    try {
      const userRes = await fetch("https://api.github.com/users/kushwith03", {
        headers: { "User-Agent": "Khushwith-Portfolio" },
        signal: controller.signal,
        next: { revalidate: 1800 },
      });

      if (userRes.ok) {
        const userData = await userRes.json();
        githubStats.public_repos = userData.public_repos || githubStats.public_repos;
        githubStats.followers = userData.followers || githubStats.followers;
      }
    } catch {
      // Fallback to static values if rate limited or timed out
    } finally {
      clearTimeout(timeoutId);
    }

    const leetcodeStats = {
      total_solved: 277,
      target: 300,
      breakdown: {
        easy: { count: 143, total: 978, label: "Easy", color: "text-emerald-400", bg: "bg-emerald-500" },
        medium: { count: 118, total: 2152, label: "Medium", color: "text-amber-400", bg: "bg-amber-500" },
        hard: { count: 16, total: 994, label: "Hard", color: "text-rose-400", bg: "bg-rose-500" },
      },
      categories: [
        { name: "Arrays & Hashing (Java)", solved: 64, progress: 92 },
        { name: "Binary Trees & Graphs", solved: 52, progress: 84 },
        { name: "Two Pointers & Binary Search", solved: 48, progress: 88 },
        { name: "Dynamic Programming", solved: 42, progress: 78 },
        { name: "Stacks, Queues & Heaps", solved: 46, progress: 85 },
      ],
      primary_lang: "Java (JDK 17)",
      ranking_percentile: "Rank #586,607",
    };

    // Attempt live fetch from LeetCode GraphQL API with 4s timeout
    const lcController = new AbortController();
    const lcTimeoutId = setTimeout(() => lcController.abort(), 4000);
    try {
      const lcRes = await fetch("https://leetcode.com/graphql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "Mozilla/5.0",
          Referer: "https://leetcode.com",
        },
        body: JSON.stringify({
          query: `query userProblemsSolved($username: String!) {
            allQuestionsCount { difficulty count }
            matchedUser(username: $username) {
              profile { ranking }
              submitStatsGlobal {
                acSubmissionNum { difficulty count }
              }
            }
          }`,
          variables: { username: "kushwith_03" },
        }),
        signal: lcController.signal,
        next: { revalidate: 1800 },
      });

      if (lcRes.ok) {
        const lcJson = await lcRes.json();
        const totals = lcJson?.data?.allQuestionsCount as Array<{ difficulty: string; count: number }> | undefined;
        const solved = lcJson?.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum as
          | Array<{ difficulty: string; count: number }>
          | undefined;
        const ranking = lcJson?.data?.matchedUser?.profile?.ranking as number | undefined;

        const findCount = (arr: Array<{ difficulty: string; count: number }> | undefined, diff: string) =>
          arr?.find((x) => x.difficulty === diff)?.count;

        const allSolved = findCount(solved, "All");
        const easySolved = findCount(solved, "Easy");
        const medSolved = findCount(solved, "Medium");
        const hardSolved = findCount(solved, "Hard");

        if (typeof allSolved === "number") leetcodeStats.total_solved = allSolved;
        if (typeof easySolved === "number") leetcodeStats.breakdown.easy.count = easySolved;
        if (typeof medSolved === "number") leetcodeStats.breakdown.medium.count = medSolved;
        if (typeof hardSolved === "number") leetcodeStats.breakdown.hard.count = hardSolved;

        const easyTotal = findCount(totals, "Easy");
        const medTotal = findCount(totals, "Medium");
        const hardTotal = findCount(totals, "Hard");
        if (typeof easyTotal === "number") leetcodeStats.breakdown.easy.total = easyTotal;
        if (typeof medTotal === "number") leetcodeStats.breakdown.medium.total = medTotal;
        if (typeof hardTotal === "number") leetcodeStats.breakdown.hard.total = hardTotal;

        if (typeof ranking === "number" && ranking > 0) {
          leetcodeStats.ranking_percentile = `Rank #${ranking.toLocaleString("en-US")}`;
        }
      }
    } catch {
      // Fallback to static snapshot if LeetCode is unreachable or timed out
    } finally {
      clearTimeout(lcTimeoutId);
    }

    return NextResponse.json({
      success: true,
      visits: 1480,
      github: githubStats,
      leetcode: leetcodeStats,
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { success: false, visits: 1480, error: "Failed to load live metrics" },
      { status: 500 }
    );
  }
}
