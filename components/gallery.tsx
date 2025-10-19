"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { cn } from "@/lib/utils";

const filters = [
  "All",
  "Suites",
  "Dining",
  "Wellness",
  "Experiences",
  "Events",
] as const;

type Filter = (typeof filters)[number];
type Category = Exclude<Filter, "All">;

type GalleryItem = {
  title: string;
  category: Category;
  description: string;
  image: string;
};

const galleryItems: GalleryItem[] = [
  {
    title: "Skyline Infinity Pool",
    category: "Wellness",
    description:
      "Sunrise reflections from the rooftop pool overlooking the heart of Kumasi.",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Emerald Presidential Suite",
    category: "Suites",
    description:
      "Floor-to-ceiling windows frame the city while bespoke furnishings elevate your stay.",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Garden Terrace Breakfast",
    category: "Dining",
    description:
      "Fresh pastries and seasonal fruit served alfresco each morning on the terrace.",
    image:
      "https://images.unsplash.com/photo-1505247964246-1f0a90443c36?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Private Chef's Table",
    category: "Dining",
    description:
      "An intimate, five-course tasting menu curated by our executive chef.",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Wellness Sanctuary Spa",
    category: "Wellness",
    description:
      "Restore balance with aromatherapy rituals in our candlelit treatment suites.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Arkomenz Signature Suite",
    category: "Suites",
    description:
      "Soft textures, layered lighting, and a curated art collection define this retreat.",
    image:
      "https://images.unsplash.com/photo-1501117716987-c8e1ecb21078?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Evening Jazz Lounge",
    category: "Experiences",
    description:
      "Live band sessions every Friday with handcrafted cocktails and warm ambience.",
    image:
      "https://images.unsplash.com/photo-1496412705862-e0088f16f791?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Grand Ballroom Celebrations",
    category: "Events",
    description:
      "Custom lighting and floral styling for weddings, galas, and milestone moments.",
    image:
      "https://images.unsplash.com/photo-1530023367847-a683933f4177?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "City Lights Rooftop",
    category: "Experiences",
    description:
      "A twilight vantage point for sunset views paired with signature small plates.",
    image:
      "https://images.unsplash.com/photo-1531256379416-9f000e90aacc?auto=format&fit=crop&w=1200&q=80",
  },
];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const displayedItems =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <section
      id="gallery"
      className="scroll-mt-32 bg-gradient-to-br from-emerald-50/40 via-white to-sky-50/30 pt-36 pb-24 font-sans sm:scroll-mt-40 sm:pt-40"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 sm:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-5">
            <p className="text-xs uppercase tracking-[0.35em] text-emerald-600/80">
              Gallery
            </p>
            <h1 className="text-4xl font-medium tracking-tight text-slate-900 sm:text-5xl">
              Discover the spaces that make Arkomenz unforgettable.
            </h1>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              From tranquil suites to vibrant social hubs, explore every corner of
              Arkomenz crafted to delight our guests and elevate each stay.
            </p>
          </div>
          <div className="flex items-start sm:items-end">
            <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700">
              {displayedItems.length} {displayedItems.length === 1 ? "scene" : "scenes"}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "rounded-full border border-emerald-100 px-5 py-2 text-sm font-medium text-emerald-700 transition hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800",
                activeFilter === filter &&
                  "border-emerald-600 bg-emerald-600 text-white shadow-lg shadow-emerald-600/20"
              )}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayedItems.map((item) => (
            <article
              key={item.title}
              className="group relative h-80 overflow-hidden rounded-[28px] border border-white/60 bg-white/60 shadow-lg shadow-slate-900/5"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent opacity-80 transition duration-500 group-hover:opacity-90" />
              <div className="relative z-10 flex h-full flex-col justify-end p-6 text-white">
                <p className="text-xs uppercase tracking-[0.4em] text-emerald-200/80">
                  {item.category}
                </p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-emerald-50/90">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="overflow-hidden rounded-[28px] bg-emerald-900 px-8 py-10 text-emerald-50 sm:px-12 sm:py-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.4em] text-emerald-200/70">
                Exclusive access
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Host your next event at Arkomenz
              </h2>
              <p className="text-sm text-emerald-100/85 sm:text-base">
                Our team curates bespoke gatherings in the ballroom, rooftop
                terrace, and private dining suites for unforgettable moments.
              </p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
            >
              Plan with us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
