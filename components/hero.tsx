import Image from "next/image";
import { Star } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-32 px-6 pt-36 pb-8 font-sans sm:scroll-mt-40 sm:px-10 sm:pt-40"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-16 lg:flex-row lg:items-center lg:gap-20">
        <div className="flex w-full max-w-xl flex-col items-start gap-8 text-slate-900">
          <div className="inline-flex items-center gap-1 max-lg:mx-auto rounded-full bg-white px-5 py-2 text-sm font-medium text-slate-600 border">
            <div className="flex items-center  text-amber-500">
              <Star className="size-4" fill="currentColor" strokeWidth={0} />
            </div>
            <span className="font-semibold text-slate-900">3.97/5</span>
            <span className="text-slate-500"> rated by customers</span>
          </div>

          <h1 className="text-4xl font-medium text-balance tracking-tight text-slate-800 sm:text-5xl max-lg:mx-auto max-lg:text-center">
            Discover comfort at Arkomenz Hotel, just 5 minutes from KNUST.
          </h1>

          <p className="max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg max-lg:text-center">
            Arkomenz Hotel is a first-class hospitality facility offering
            unmatched customer service in a peaceful environment
          </p>

          <div className="flex max-lg:justify-center w-full flex-col gap-4  sm:flex-row">
            <Button
              size="lg"
              className="h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 px-8 text-sm  text-white shadow-lg shadow-[#1f3aff]/15 transition-transform "
            >
              Book Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-slate-300 bg-white px-8 text-sm text-slate-900 transition-transform "
            >
              Contact Us
            </Button>
          </div>
        </div>

        <div className="w-full max-w-xl">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
            <img
              src="/hero.jpg"
              alt="Team of SaaS experts at the office"
              className="object-cover h-full w-full"
              // priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
