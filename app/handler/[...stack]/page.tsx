import { StackHandler } from "@stackframe/stack";
import { stackServerApp } from "@/src/stack";

interface HandlerProps {
  params: Promise<{ stack: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Handler(props: HandlerProps) {
  // Next.js 15: params and searchParams are now Promises, need to await them
  const params = await props.params;
  const searchParams = await props.searchParams;

  return <StackHandler fullPage app={stackServerApp} routeProps={{
    params: Promise.resolve(params),
    searchParams: Promise.resolve(searchParams)
  }} />;
}

