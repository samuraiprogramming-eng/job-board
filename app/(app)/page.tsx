import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold">Job Board</h1>
      <p className="text-lg text-zinc-600 dark:text-zinc-400">
        Welcome to the Job Board!
      </p>
      <Button variant="default" className="mt-4">
        <Link href="/dashboard/applications">Go to Applications</Link>
      </Button>
    </div>
  );
}
