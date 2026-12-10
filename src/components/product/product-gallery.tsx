'use client';

import Image from 'next/image';
import { useState } from 'react';

export function ProductGallery({ gallery, name }: { gallery: string[]; name: string }) {
  const images = gallery.length > 0 ? gallery : [];
  const [active, setActive] = useState(images[0]);

  if (images.length === 0) {
    return <div className="aspect-square w-full rounded-3xl bg-light-surface-container" />;
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-light-surface-container">
        <Image
          src={active}
          alt={name}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 520px"
          className="object-cover"
        />
      </div>

      {images.length > 1 ? (
        <div className="flex gap-2" role="tablist" aria-label="تصاویر محصول">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              role="tab"
              aria-selected={image === active}
              aria-label={`تصویر ${index + 1}`}
              onClick={() => setActive(image)}
              className={
                image === active
                  ? 'relative h-16 w-16 overflow-hidden rounded-2xl outline outline-2 outline-honey outline-offset-2'
                  : 'relative h-16 w-16 overflow-hidden rounded-2xl opacity-75 outline outline-1 outline-light-outline-variant transition-opacity hover:opacity-100'
              }
            >
              <Image src={image} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
