import { cn } from "../../utils/format";

/** SUH Tech mark from /public/icons, on a white tile so it reads on any background. */
export function Logo({ size = "md", className }) {
  const sizes = { sm: "size-9 rounded-xl p-1.5", md: "size-10 rounded-xl p-1.5", lg: "size-12 rounded-2xl p-2" };
  return (
    <span className={cn("grid shrink-0 place-items-center bg-white shadow-sm ring-1 ring-black/5", sizes[size], className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.svg" alt="SUH Tech" className="size-full object-contain" />
    </span>
  );
}
