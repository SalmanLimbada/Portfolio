import SparkleCursor from "@/components/SparkleCursor";
import PortfolioContent from "@/components/PortfolioContent";
import ContributionGraph, {
  type ContributionDay,
} from "@/components/ContributionGraph";

interface ContributionsResponse {
  total?: { lastYear?: number };
  contributions?: ContributionDay[];
}

async function getContributions(): Promise<{
  days: ContributionDay[];
  total: number;
}> {
  try {
    const res = await fetch(
      "https://github-contributions-api.jogruber.de/v4/SalmanLimbada?y=last",
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return { days: [], total: 0 };
    const data = (await res.json()) as ContributionsResponse;
    return {
      days: data.contributions ?? [],
      total: data.total?.lastYear ?? 0,
    };
  } catch {
    return { days: [], total: 0 };
  }
}

export default async function Home() {
  const { days, total } = await getContributions();

  return (
    <div className="relative min-h-screen">
      <SparkleCursor />
      <PortfolioContent>
        <ContributionGraph days={days} total={total} />
      </PortfolioContent>
    </div>
  );
}
