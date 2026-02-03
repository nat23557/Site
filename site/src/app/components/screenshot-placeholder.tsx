import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog";
import { cn } from "@/app/components/ui/utils";
import { Image, ZoomIn } from "lucide-react";

interface ScreenshotPlaceholderProps {
  id: string;
  title: string;
  value: string;
  aspectRatio?: "16/9" | "4/3" | "9/16";
  className?: string;
  imageSrc?: string;
  alt?: string;
}

export function ScreenshotPlaceholder({
  id,
  title,
  value,
  aspectRatio = "16/9",
  className = "",
  imageSrc,
  alt,
}: ScreenshotPlaceholderProps) {
  const hasImage = Boolean(imageSrc);

  if (hasImage) {
    return (
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label={`Open ${title} screenshot`}
            className={cn(
              "group relative w-full overflow-hidden rounded-lg border border-gray-200 bg-white text-left shadow-sm transition hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--rama-teal)]/60 cursor-zoom-in",
              className,
            )}
            style={{ aspectRatio }}
          >
            <img
              src={imageSrc}
              alt={alt ?? `${title} screenshot`}
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-slate-950/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="absolute inset-3 flex items-end justify-between gap-3 text-white">
              <span className="text-[11px] font-mono tracking-wide bg-black/50 px-2.5 py-1 rounded-full">
                {id}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-black/55 px-2.5 py-1 rounded-full">
                <ZoomIn className="h-3 w-3" />
                View
              </span>
            </div>
          </button>
        </DialogTrigger>
        <DialogContent className="w-full max-w-[min(98vw,1400px)] border-0 bg-transparent p-0 shadow-none">
          <div className="relative">
            <div className="absolute -inset-6 rounded-[36px] bg-[radial-gradient(circle_at_top,rgba(45,212,191,0.35),transparent_60%),radial-gradient(circle_at_bottom,rgba(234,179,8,0.28),transparent_65%)] blur-2xl opacity-80" />
            <div className="relative rounded-[30px] bg-[linear-gradient(135deg,rgba(15,23,42,0.92),rgba(2,6,23,0.88))] p-[1px] shadow-[0_40px_120px_rgba(2,6,23,0.45)]">
              <div className="relative overflow-hidden rounded-[29px] bg-white/95">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(255,255,255,0.8),transparent_45%)]" />
                <div className="relative p-3 sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <DialogTitle className="text-xl font-semibold text-[var(--rama-charcoal)]">
                        {title}
                      </DialogTitle>
                      <DialogDescription className="text-sm text-gray-600">
                        {value}
                      </DialogDescription>
                    </div>
                    <span className="text-xs font-mono text-[var(--rama-teal)] bg-[var(--rama-teal)]/10 px-3 py-1 rounded-full">
                      {id}
                    </span>
                  </div>
                  <div className="mt-4 rounded-2xl bg-gradient-to-br from-slate-900/5 to-transparent p-2 sm:p-3">
                    <img
                      src={imageSrc}
                      alt={alt ?? `${title} screenshot`}
                      className="max-h-[82vh] w-full rounded-xl object-contain bg-white shadow-lg"
                      decoding="async"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-gray-500">
                    <span>Tap outside to close</span>
                    <span>Rama TradeOps</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <div
      className={cn(
        "relative rounded-lg overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-dashed border-[var(--rama-teal)]/30",
        className,
      )}
      style={{ aspectRatio }}
    >
      {/* Placeholder Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white rounded-full p-4 mb-4 shadow-md">
          <Image className="w-8 h-8 text-[var(--rama-teal)]" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-mono text-[var(--rama-teal)] bg-white px-3 py-1 rounded-full inline-block">
            {id}
          </p>
          <h4 className="text-sm font-semibold text-[var(--rama-charcoal)]">
            {title}
          </h4>
          <p className="text-xs text-gray-600 max-w-md">{value}</p>
        </div>
      </div>

      {/* Corner Markers */}
      <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[var(--rama-teal)]" />
      <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[var(--rama-teal)]" />
      <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[var(--rama-teal)]" />
      <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[var(--rama-teal)]" />
    </div>
  );
}
