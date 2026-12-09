import Link from "next/link";

function DashboardPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-4">Admin Dashboard</h1>
      <Link
        href="/dashboard/jobs"
        className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
      >
        View Jobs
      </Link>
      <Link
        href="/dashboard/applications"
        className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
      >
        View Applications
      </Link>
    </div>
  );
}
export default DashboardPage;
