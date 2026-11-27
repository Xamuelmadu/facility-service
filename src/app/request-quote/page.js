import { Suspense } from "react";
import QuoteForm from "@/components/QuoteForm";

const allowedServices = new Set([
  "cleaning",
  "grounds",
  "fumigation",
]);

async function QuoteContent({ searchParams }) {
  const params = await searchParams;

  const requestedService =
    typeof params?.service === "string"
      ? params.service
      : "";

  const initialService = allowedServices.has(requestedService)
    ? requestedService
    : "";

  return <QuoteForm initialService={initialService} />;
}

export default function RequestQuotePage({ searchParams }) {
  return (
    <main>
      <Suspense
        fallback={
          <div style={{ padding: "48px 24px" }}>
            Loading quotation form...
          </div>
        }
      >
        <QuoteContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
