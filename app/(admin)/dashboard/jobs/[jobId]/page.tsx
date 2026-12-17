export const instant = false;
import Link from "next/link";

type Props = {
  params: Promise<{
    jobId: string;
  }>;
};

async function JobDetailsPage({ params }: Props) {
  const { jobId } = await params;
  console.log("Job ID:", jobId); // Log the jobId to the console
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-4">
        Job Details for Job ID: {jobId}
      </h1>
      <Link
        href={`/dashboard/jobs/${jobId}/edit`}
        className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
      >
        Edit Job
      </Link>
      <Link
        href="/dashboard/jobs"
        className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
      >
        Back to Jobs
      </Link>
    </div>
  );
}
export default JobDetailsPage;
