import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold">Job Board</h1>
      <p className="text-lg text-zinc-600 dark:text-zinc-400">
        Welcome to the Job Board!
      </p>
      <Link
        href="/jobs"
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
      >
        View Jobs
      </Link>
    </div>
  );
}
