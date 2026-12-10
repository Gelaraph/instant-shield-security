"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function NewsPageError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("News page error:", error);
  }, [error]);

  return (
    <section className="bg-background py-24">
      <div className="container-x flex flex-col items-start gap-5">
        <p role="alert" className="text-foreground">
          The news page could not be loaded.
        </p>

        <Button type="button" variant="outline" onClick={reset}>
          Try again
        </Button>
      </div>
    </section>
  );
}
