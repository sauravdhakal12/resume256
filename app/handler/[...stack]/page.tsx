import { Suspense } from "react";
import { StackHandler } from "@stackframe/stack";
import { stackServerApp } from "@/src/stack";

interface HandlerProps {
  params: Promise<{ stack: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="mt-4 text-gray-600">Loading...</p>
      </div>
    </div>
  );
}

export default async function Handler(props: HandlerProps) {
  // Next.js 15: params and searchParams are now Promises, need to await them
  const params = await props.params;
  const searchParams = await props.searchParams;

  return (
    <Suspense fallback={<LoadingFallback />}>
      <StackHandler fullPage app={stackServerApp} routeProps={{
        params: Promise.resolve(params),
        searchParams: Promise.resolve(searchParams)
      }} />
    </Suspense>
  );
}

