"use client";

import { useState } from "react";

/* Replace these with your real projects: name, category, location, photo.
   Category must be one of: Home, Office, Commercial. */
const projects = [
  {
    name: "Home project 1",
    category: "Home",
    location: "Chennai, TamilNadu",
    image: "/project_pics/Bedroom.jpeg",
  },
  {
    name: "Home project 2",
    category: "Home",
    location: "Madurai, Tamilnadu",
    image: "/project_pics/Dining.jpeg",
  },
  {
    name: "Home project 3",
    category: "Home",
    location: "Chennai, Tamilnadu",
    image: "/project_pics/Kitchen.jpeg",
  },
  {
    name: "Home project 4",
    category: "Home",
    location: "Chennai, Tamilnadu",
    image: "/project_pics/Living_Area.jpeg",
  },
  {
    name: "Home project 5",
    category: "Home",
    location: "Chennai, Tamilnadu",
    image: "/project_pics/Living_area_Traditional.jpeg",
  },
  {
    name: "Home project 6",
    category: "Home",
    location: "Chennai, Tamilnadu",
    image: "/project_pics/TV_unit_2.jpeg",
  },
];

const filters = ["All", "Home", "Office", "Commercial"];

export default function ProjectGallery() {
  const [active, setActive] = useState("All");
  const shown =
    active === "All" ? projects : projects.filter((p) => p.category === active);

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
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {shown.map((p) => (
          <article className="project-card" key={p.name}>
            <div className="project-image">
              <img src={p.image} alt={p.name} loading="lazy" />
            </div>
            <div className="concept-meta">{p.category}</div>
            <h3>{p.name}</h3>
            <p>{p.location}</p>
          </article>
        ))}
      </div>
    </>
  );
}
