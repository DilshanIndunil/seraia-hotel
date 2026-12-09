"use client";

import React, { useState } from "react";
import { GALLERY_PHOTOS } from "@/data/house";
import { LightboxModal } from "./LightboxModal";
import { Reveal } from "./MotionPrimitives";

export function GalleryClient() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="bg-[var(--paper)] pb-24 md:pb-36">
      <div className="container-editorial">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-10">
          {GALLERY_PHOTOS.map((item, idx) => (
            <Reveal key={`${item.image}-${idx}`} className="break-inside-avoid">
              <figure>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group block w-full overflow-hidden bg-[var(--stone)] cursor-zoom-in text-left"
                  aria-label={`Inspect photograph: ${item.caption}`}
                >
                  <div
                    className={
                      item.orientation === "portrait" ? "aspect-[3/4]" : "aspect-[3/2]"
                    }
                  >
                    <img
                      src={item.image}
                      alt={item.caption}
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                </button>
                <figcaption className="type-caption mt-3">{item.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      <LightboxModal
        slides={GALLERY_PHOTOS.map((g) => ({ src: g.image, caption: g.caption }))}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}
