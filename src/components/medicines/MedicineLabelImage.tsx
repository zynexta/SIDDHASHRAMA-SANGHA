import Image from "next/image";
import { cn } from "@/lib/utils";

interface MedicineLabelImageProps {
  name: string;
  size?: "card" | "detail";
  priority?: boolean;
  className?: string;
}

export function MedicineLabelImage({
  name,
  size = "card",
  priority = false,
  className,
}: MedicineLabelImageProps) {
  return (
    <div
      className={cn(
        "relative aspect-[3/2] w-full overflow-hidden bg-white",
        className
      )}
    >
      <Image
        src="/images/medicines/medicine-label-template.jpg"
        alt={name}
        fill
        priority={priority}
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        sizes={
          size === "detail"
            ? "(max-width: 1024px) 100vw, 42vw"
            : "(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        }
      />

      {/* Centered Medicine Name inside the Dark-Green Cartouche */}
      <div className="pointer-events-none absolute left-[22%] right-[22%] top-[44%] flex h-[20%] items-center justify-center px-1.5 text-center">
        <span
          className={cn(
            "line-clamp-2 font-serif font-bold leading-[1.15] tracking-wide text-[#F8F5EC] drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]",
            size === "detail"
              ? "text-sm sm:text-lg lg:text-xl"
              : "text-[9px] sm:text-[11px] lg:text-[12px]"
          )}
        >
          {name}
        </span>
      </div>
    </div>
  );
}

