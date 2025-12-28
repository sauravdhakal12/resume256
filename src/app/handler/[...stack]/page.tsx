import { Suspense } from "react";
import Link from "next/link";
import { StackHandler } from "@stackframe/stack";
import { stackServerApp } from "@/stack";
import Loading from "@/components/common/Loading";
import { Feature, isFeatureEnabled } from "@/lib/config/features";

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
      {/* Access Request Banner */}
      {isFeatureEnabled(Feature.REQUEST_ACCESS) && (
        <div className="bg-gradient-to-r from-brand-primary-hover via-brand-primary-hover to-brand-accent-hover text-white px-4 py-4 shadow-lg">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <div className="flex items-center gap-2">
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
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-sm font-bold text-center sm:text-left">
                Don&apos;t have access yet?
              </p>
            </div>
            <Link
              href="/request-access"
              className="inline-flex items-center gap-2 px-5 py-2 bg-white text-brand-primary-hover font-bold text-sm rounded-full hover:bg-brand-primary/5 transition-all duration-200 hover:scale-105 shadow-lg"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Request Access
            </Link>
          </div>
        </div>
      )}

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

