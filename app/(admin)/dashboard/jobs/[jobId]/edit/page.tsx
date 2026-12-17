export const instant = false;
import Link from "next/link";

type Props = {
  params: Promise<{
    jobId: string;
  }>;
};

async function EditJobPage({ params }: Props) {
  const { jobId } = await params;
  console.log("Editing Job ID:", jobId);
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-4">
        Edit Job Details for Job ID: {jobId}
      </h1>
      <Link
        href={`/dashboard/jobs/${jobId}`}
        className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
      >
        Back to Job Details
      </Link>
    </div>
  );
}

export default EditJobPage;
