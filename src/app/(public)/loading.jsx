import Image from "next/image";
import GenerLogo from "@/app/assets/gener_logo.png";

export default function Loading() {
  return (
    <div role="status" className="flex min-h-[60vh] flex-col items-center justify-center gap-8">
      <div className="relative flex size-32 items-center justify-center">
        <div aria-hidden="true" className="absolute inset-0 rounded-full bg-dark-red/40 blur-2xl motion-safe:animate-pulse" />
        <div aria-hidden="true" className="absolute inset-0 rounded-full border-4 border-stone-800 border-t-light-red motion-safe:animate-spin" />
        <Image src={GenerLogo} alt="" width={80} height={80} loading="eager" className="relative rounded-full" />
      </div>
      <p className="text-xs uppercase tracking-[0.3em] text-stone-400">Loading</p>
    </div>
  );
}