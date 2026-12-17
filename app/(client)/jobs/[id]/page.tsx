export const instant = false;

type Props = {
  params: Promise<{ id: string }>;
};

async function JobDetailsPage({ params }: Props) {
  const { id } = await params;
  console.log(id);
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold">Job Details</h1>
      <p className="text-lg text-zinc-600 dark:text-zinc-400">
        Welcome to the job details page for {id}!
      </p>
    </div>
  );
}
export default JobDetailsPage;
