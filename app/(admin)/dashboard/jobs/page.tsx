import Link from "next/link";

function JobsManagementPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-4">Jobs Management</h1>
      <Link
        href="/dashboard/jobs/new"
        className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 mb-2"
      >
        New Job
      </Link>
      <Link
        href="/dashboard/jobs/1"
        className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 mb-2"
      >
        View Job 1
      </Link>
      <Link
        href="/dashboard/jobs/2"
        className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 mb-2"
      >
        View Job 2
      </Link>
      <Link
        href="/dashboard/jobs/3"
        className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 mb-2"
      >
        View Job 3
      </Link>
    </div>
  );
}

export default JobsManagementPage;
