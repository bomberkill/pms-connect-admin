import { Button } from "@/components/ui/button";

export function Paginator({
  page,
  pageCount,
  onPageChange,
}: {
  page: number;
  pageCount: number;
  onPageChange: (p: number) => void;
}) {
  const prev = () => onPageChange(Math.max(1, page - 1));
  const next = () => onPageChange(Math.min(pageCount, page + 1));

  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="sm" onClick={prev} disabled={page <= 1}>
        Previous
      </Button>
      <span className="text-sm">
        Page <span className="font-medium">{page}</span> of{" "}
        <span className="font-medium">{pageCount}</span>
      </span>
      <Button variant="outline" size="sm" onClick={next} disabled={page >= pageCount}>
        Next
      </Button>
    </div>
  );
}
