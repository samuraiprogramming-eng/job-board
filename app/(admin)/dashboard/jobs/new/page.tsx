import Link from "next/link";

function NewJobPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-4">Create New Job</h1>
      <Link
        href="/dashboard/jobs"
        className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
      >
        Back to Jobs
      </Link>
    </div>
  );
}
export default NewJobPage;
