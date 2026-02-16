import DashboardLayout from "../components/layout/DashboardLayout";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import ErrorState from "../components/ui/ErrorState";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import useUsers from "../hooks/useUsers";

function MetricCard({ label, value }) {
  return (
    <Card className="border border-[var(--panel-border,#222228)] p-6">
      <p className="text-sm text-[var(--text-muted,#9E9E9E)]">{label}</p>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text-primary,#FFFFFF)] sm:text-4xl">
        {value}
      </p>
    </Card>
  );
}

export default function Dashboard() {
  const { users, totalUsers, uniqueCompanies, loading, error, refetch } =
    useUsers();
  const usersWithWebsite = users.filter((user) =>
    Boolean(user?.website),
  ).length;
  const usersWithPhone = users.filter((user) => Boolean(user?.phone)).length;

  return (
    <DashboardLayout title="Dashboard">
      <section aria-label="Dashboard summary" className="w-full min-w-0">
        {loading ? (
          <div className="flex min-h-[220px] items-center justify-center rounded-[10px] border border-[var(--panel-border,#222228)] bg-[var(--panel-bg,#18181C)] p-6">
            <LoadingSpinner label="Loading dashboard metrics" />
          </div>
        ) : null}

        {!loading && error ? (
          <ErrorState
            title="Failed to load users"
            description={error}
            action={
              <Button type="button" onClick={refetch}>
                Retry
              </Button>
            }
          />
        ) : null}

        {!loading && !error ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard label="Total Users" value={totalUsers} />
            <MetricCard label="Unique Companies" value={uniqueCompanies} />
            <MetricCard label="Users With Website" value={usersWithWebsite} />
            <MetricCard label="Users With Phone" value={usersWithPhone} />
          </div>
        ) : null}
      </section>
    </DashboardLayout>
  );
}
