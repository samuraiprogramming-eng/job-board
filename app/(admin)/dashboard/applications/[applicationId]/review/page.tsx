export const instant = false;
import Link from "next/link";

type Props = {
  params: Promise<{
    applicationId: string;
  }>;
};

async function ApplicationReviewPage({ params }: Props) {
  const { applicationId } = await params;
  console.log("Viewing Application ID:", applicationId);
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-4">
        Viewing Application Review for Application ID: {applicationId}
      </h1>
      <Link
        href={`/dashboard/applications/${applicationId}`}
        className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
      >
        Back to Application
      </Link>
    </div>
  );
}

export default ApplicationReviewPage;
