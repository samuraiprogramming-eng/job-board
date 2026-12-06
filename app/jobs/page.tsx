import Link from "next/link";

function JobsPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold">Jobs Page</h1>
      <div className="mt-4 flex flex-col items-center border border-gray-300 dark:border-gray-600 rounded-md p-4">
        <h2 className="text-2xl font-bold mb-1">Frontend Engineer</h2>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Remote, Full-time, $80k - $120k
        </p>
        <Link
          href="/jobs/1"
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          View Job Details
        </Link>
      </div>
    </div>
  );
}

export default JobsPage;
