"use client";

import Image from "next/image";
import { useState } from "react";
import { galleryFilters, galleryItems, type GalleryItem } from "@/lib/site-data";

export function GalleryGrid() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <>
      <div className="gallery-controls" role="tablist" aria-label="Bộ lọc ảnh">
        {galleryFilters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            className={`filter-chip ${activeFilter === filter.value ? "active" : ""}`}
            onClick={() => setActiveFilter(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {filteredItems.map((item) => (
          <article
            key={item.id}
            className="gallery-card"
            onClick={() => setSelectedItem(item)}
          >
            <Image src={item.image} alt={item.title} width={800} height={980} />
            <div className="gallery-card-content">
              <span className="gallery-tag">{item.categoryLabel}</span>
              <h3>{item.title}</h3>
            </div>
          </article>
        ))}
      </div>

      {selectedItem ? (
        <div className="gallery-lightbox" onClick={() => setSelectedItem(null)}>
          <div
            className="gallery-lightbox-card"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={selectedItem.image}
              alt={selectedItem.title}
              width={800}
              height={980}
            />
            <div className="gallery-lightbox-copy">
              <div>
                <span className="eyebrow">{selectedItem.categoryLabel}</span>
                <h3>{selectedItem.title}</h3>
                <p>{selectedItem.description}</p>
              </div>
              <button
                type="button"
                className="close-button"
                onClick={() => setSelectedItem(null)}
                aria-label="Đóng ảnh lớn"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
