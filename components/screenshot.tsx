import Image from "next/image";

/** A platform screenshot inside a simple browser frame. */
export function Screenshot({
  src,
  alt,
  label = "AccelMinds Learning Platform",
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  label?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure
      className={`overflow-hidden rounded-lg bg-white shadow-2xl shadow-navy-900/20 ring-1 ring-black/5 ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-red-300" />
        <span className="size-2.5 rounded-full bg-amber-300" />
        <span className="size-2.5 rounded-full bg-emerald-300" />
        <span className="ml-3 truncate rounded-md bg-white px-3 py-0.5 text-[11px] text-slate-400 ring-1 ring-slate-200">
          {label}
        </span>
      </div>
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={770}
        priority={priority}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="h-auto w-full"
      />
    </figure>
  );
}
