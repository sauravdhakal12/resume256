import { Suspense } from "react";
import { StackHandler } from "@stackframe/stack";
import { stackServerApp } from "@/stack";
import Loading from "@/components/common/Loading";

interface HandlerProps {
  params: Promise<{ stack: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Handler(props: HandlerProps) {
  // Next.js 15: params and searchParams are now Promises, need to await them
  const params = await props.params;
  const searchParams = await props.searchParams;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Registration Disabled Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-4 py-3 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <svg
            className="w-5 h-5 flex-shrink-0 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <p className="text-sm font-semibold text-center">
            Registrations are currently unavailable. Please check back later.
          </p>
        </div>
      </div>

      {/* Stack Auth Handler */}
      <div className="flex-1">
        <Suspense fallback={<Loading fullScreen size="lg" />}>
          <StackHandler fullPage app={stackServerApp} routeProps={{
            params: Promise.resolve(params),
            searchParams: Promise.resolve(searchParams)
          }} />
        </Suspense>
      </div>
    </div>
  );
}

