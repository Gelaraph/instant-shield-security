export default function NewsLoading() {
  return (
    <section className="container-x py-16">
      <div className="animate-pulse space-y-8">
        <div className="h-8 w-40 rounded bg-muted" />
        <div className="h-12 max-w-md rounded bg-muted" />
        <div className="h-5 max-w-xl rounded bg-muted" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-72 rounded-xl bg-muted" />
          ))}
        </div>
      </div>
    </section>
  );
}
