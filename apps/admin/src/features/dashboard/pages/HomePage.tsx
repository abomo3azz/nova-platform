import { StatsCards } from "../components/StatsCards";
import { QuickActions } from "../components/QuickActions";
import { RecentActivity } from "../components/RecentActivity";
import { AIStatus } from "../components/AIStatus";

export function HomePage() {
  return (
    <>
      <h1
        style={{
          margin: 0,
          fontSize: 32,
          fontWeight: 700,
        }}
      >
        Welcome back 👋
      </h1>

      <p
        style={{
          color: "#64748b",
          marginTop: 8,
          marginBottom: 30,
          fontSize: 17,
        }}
      >
        Future School Dashboard
      </p>

      <StatsCards />

      <div
        style={{
          marginTop: 28,
        }}
      >
        <QuickActions />
      </div>

      <div className="dashboard-bottom">
        <RecentActivity />

        <AIStatus />
      </div>
    </>
  );
}