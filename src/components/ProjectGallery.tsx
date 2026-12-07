"use client";

import { useState, useEffect, useCallback } from "react";

/* For each project:
   - `cover` is the image shown on the card.
   - `images` is the list of photos shown when the project is opened
     (include the cover again if you want it to appear in the lightbox).
   Category must be one of: Home, Office, Commercial. */
const projects = [
  {
    name: "Home project 1",
    category: "Home",
    location: "Chennai, TamilNadu",
    cover: "/project_pics/project1/1.jpeg",
    images: [
      "/project_pics/project1/1.jpeg",
      "/project_pics/project1/2.jpeg",
      "/project_pics/project1/3.jpeg",
      "/project_pics/project1/4.jpeg",
      "/project_pics/project1/5.jpg",
    ],
  },
  {
    name: "Home project 2",
    category: "Home",
    location: "Madurai, Tamilnadu",
    cover: "/project_pics/project2/1.jpg",
    images: [
      "/project_pics/project2/1.jpg",
      "/project_pics/project2/2.jpg",
      "/project_pics/project2/3.jpg",
      "/project_pics/project2/4.jpeg",
      "/project_pics/project2/5.jpg",
      "/project_pics/project2/6.jpeg",
    ],
  },
  {
    name: "Home project 3",
    category: "Home",
    location: "Chennai, Tamilnadu",
    cover: "/project_pics/project3/1.jpeg",
    images: [
      "/project_pics/project3/1.jpeg",
      "/project_pics/project3/2.jpg",
      "/project_pics/project3/3.jpg",
      "/project_pics/project3/4.jpg",
      "/project_pics/project3/5.jpeg",
    ],
  },
  {
    name: "Home project 4",
    category: "Home",
    location: "Chennai, Tamilnadu",
    cover: "/project_pics/project4/1.jpg",
    images: [
      "/project_pics/project4/1.jpg",
      "/project_pics/project4/2.jpg",
      "/project_pics/project4/3.jpg",
      "/project_pics/project4/4.jpg",
      "/project_pics/project4/5.jpg",
      "/project_pics/project4/6.jpg",
      "/project_pics/project4/7.jpeg",
      "/project_pics/project4/8.jpeg",
      "/project_pics/project4/9.jpg",
      "/project_pics/project4/10.jpg",
      "/project_pics/project4/11.jpg",
    ],
  },
  {
    name: "Home project 5",
    category: "Home",
    location: "Chennai, Tamilnadu",
    cover: "/project_pics/project5/1.jpeg",
    images: [
      "/project_pics/project5/1.jpeg",
      "/project_pics/project5/2.jpg",
      "/project_pics/project5/3.jpg",
      "/project_pics/project5/4.jpg",
      "/project_pics/project5/5.jpg",
      "/project_pics/project5/6.jpeg",
      "/project_pics/project5/7.jpg",
    ],
  },
  {
    name: "Home project 6",
    category: "Home",
    location: "Chennai, Tamilnadu",
    cover: "/project_pics/project6/1.jpeg",
    images: [
      "/project_pics/project6/1.jpeg",
      "/project_pics/project6/2.jpg",
      "/project_pics/project6/3.jpeg",
      "/project_pics/project6/4.jpg",
      "/project_pics/project6/5.jpg",
      "/project_pics/project6/6.jpeg",
    ],
  },
];

const filters = ["All", "Home", "Office", "Commercial"];

export default function ProjectGallery() {
  const [active, setActive] = useState("All");
  // Which project is open (index into `shown`). null = lightbox closed.
  const [selected, setSelected] = useState<number | null>(null);
  // Which photo of that project is showing.
  const [photoIndex, setPhotoIndex] = useState(0);

  const shown =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  const current = selected !== null ? shown[selected] : null;
  const photoCount = current ? current.images.length : 0;

  const openProject = (index: number) => {
    setSelected(index);
    setPhotoIndex(0);
  };

  const close = useCallback(() => setSelected(null), []);

  const showPrev = useCallback(() => {
    setPhotoIndex((i) => (i - 1 + photoCount) % photoCount);
  }, [photoCount]);

  const showNext = useCallback(() => {
    setPhotoIndex((i) => (i + 1) % photoCount);
  }, [photoCount]);

  // Keyboard controls + lock page scroll while the lightbox is open
  useEffect(() => {
    if (selected === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [selected, close, showPrev, showNext]);

  const handleFilter = (f: string) => {
    setActive(f);
    setSelected(null);
  };

  return (
    <>
      <div className="filter-bar" role="tablist" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={active === f}
            className={`filter-btn${active === f ? " active" : ""}`}
            onClick={() => handleFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {shown.map((p, index) => (
          <article
            className="project-card"
            key={p.name}
            role="button"
            tabIndex={0}
            aria-label={`View ${p.name}`}
            onClick={() => openProject(index)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openProject(index);
              }
            }}
          >
            <div className="project-image">
              <img src={p.cover} alt={p.name} loading="lazy" />
              <span className="project-image-overlay">
                View {p.images.length} photos
              </span>
            </div>
            <div className="concept-meta">{p.category}</div>
            <h3>{p.name}</h3>
            <p>{p.location}</p>
          </article>
        ))}
      </div>

      {current && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.name}
          onClick={close}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close"
            onClick={close}
          >
            ×
          </button>

          {photoCount > 1 && (
            <button
              type="button"
              className="lightbox-nav lightbox-prev"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
            >
              ‹
            </button>
          )}

          <figure
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              key={current.images[photoIndex]}
              src={current.images[photoIndex]}
              alt={`${current.name} – photo ${photoIndex + 1}`}
            />

            <figcaption>
              <div>
                <span className="lightbox-category">{current.category}</span>
                <h3>{current.name}</h3>
                <p>{current.location}</p>
              </div>
              <span className="lightbox-count">
                {photoIndex + 1} / {photoCount}
              </span>
            </figcaption>

            {photoCount > 1 && (
              <div className="lightbox-thumbs">
                {current.images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    className={`lightbox-thumb${
                      i === photoIndex ? " active" : ""
                    }`}
                    aria-label={`Show photo ${i + 1}`}
                    onClick={() => setPhotoIndex(i)}
                  >
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            )}
          </figure>

          {photoCount > 1 && (
            <button
              type="button"
              className="lightbox-nav lightbox-next"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
            >
              ›
            </button>
          )}
        </div>
      )}
    </>
  );
}
