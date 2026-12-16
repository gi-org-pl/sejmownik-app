import type { MpCardSkeletonProps } from "./MpCardSkeleton.types";

const BLOCK_CLASS_NAME = "rounded-full bg-white";

const FactSkeleton = () => (
  <span className="flex items-center gap-2">
    <span className={`h-6 w-10 ${BLOCK_CLASS_NAME}`} />
    <span className={`h-4 w-16 ${BLOCK_CLASS_NAME}`} />
  </span>
);

export const MpCardSkeleton = ({ variant }: MpCardSkeletonProps) => (
  <div
    aria-busy="true"
    className="flex h-full flex-col gap-3 rounded-2xl bg-gi-ash p-4"
  >
    <div aria-hidden="true" className="flex items-center gap-3">
      <span className={`size-12 shrink-0 ${BLOCK_CLASS_NAME}`} />
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className={`h-5 w-42.5 max-w-full ${BLOCK_CLASS_NAME}`} />
        <span className={`h-5 w-27.5 max-w-full ${BLOCK_CLASS_NAME}`} />
      </span>
    </div>
    {variant === "full" ? (
      <div
        data-testid="mp-card-skeleton-facts"
        aria-hidden="true"
        className="flex gap-4 border-t border-gi-light-gray-dark pt-3"
      >
        <FactSkeleton />
        <FactSkeleton />
      </div>
    ) : null}
  </div>
);
