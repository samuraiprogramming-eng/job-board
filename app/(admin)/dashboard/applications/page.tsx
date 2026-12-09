import Link from "next/link";

function ApplicationsPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-4">Applications</h1>
      <Link
        href="/dashboard/applications/1"
        className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 mb-2"
      >
        View Application 1
      </Link>
      <Link
        href="/dashboard/applications/2"
        className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 mb-2"
      >
        View Application 2
      </Link>
      <Link
        href="/dashboard/applications/3"
        className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 mb-2"
      >
        View Application 3
      </Link>
    </div>
  );
}

export default ApplicationsPage;
