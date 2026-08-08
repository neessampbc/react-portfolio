import React, { useState } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { Link, useSearchParams } from "react-router-dom";
import { FaFileAlt } from "react-icons/fa";
import { dataportfolio, meta } from "../../content_option";

// Canonical taxonomy display order: Organization tags, then Discipline tags, then Format tags.
const TAG_ORDER = [
  "Perpetual Learning",
  "Food4Education",
  "Makani",
  "Ramp",
  "Independent",
  "AI Engineering",
  "Design",
  "Backend",
  "Frontend",
  "Full-Stack",
  "DevOps",
  "Marketing",
  "C++",
  "Case Study",
  "Open Source",
];

// Derived from the data rather than hardcoded, so a tag with zero current projects never
// renders as a chip.
const AVAILABLE_TAGS = TAG_ORDER.filter((tag) =>
  dataportfolio.some((project) => project.tags.includes(tag))
);

// A project's video can live at the top level (entry.video) or inline within a section's
// body (as a { media: "video", src } object) - check both so the grid thumbnail can prefer
// video over a static image no matter where that video is attached.
const findThumbnailVideo = (entry) => {
  if (entry.video) return entry.video;
  for (const section of entry.sections) {
    for (const item of section.body) {
      if (typeof item === "object" && item.media === "video") {
        return item.src;
      }
    }
  }
  return null;
};

export const Portfolio = () => {
  const [searchParams] = useSearchParams();
  // Lazy initializer so this only reads the URL once, on mount. The tag chips stay
  // purely client-state-driven after that, the URL is never read or written again.
  const [selectedTags, setSelectedTags] = useState(() => {
    const tagsParam = searchParams.get("tags");
    if (!tagsParam) return [];
    return tagsParam
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => AVAILABLE_TAGS.includes(tag));
  });

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filteredProjects =
    selectedTags.length === 0
      ? dataportfolio
      : dataportfolio.filter((project) =>
          project.tags.some((tag) => selectedTags.includes(tag))
        );

  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> Portfolio | {meta.title} </title>{" "}
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4"> Portfolio </h1>{" "}
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        <div className="po_tag_filter mb-5">
          <button
            type="button"
            className={`po_tag_chip${selectedTags.length === 0 ? " active" : ""}`}
            onClick={() => setSelectedTags([])}
          >
            All
          </button>
          {AVAILABLE_TAGS.map((tag) => (
            <button
              type="button"
              key={tag}
              className={`po_tag_chip${selectedTags.includes(tag) ? " active" : ""}`}
              onClick={() => toggleTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
        <div className="mb-5 po_items_ho">
          {filteredProjects.length === 0 ? (
            <p className="po_no_results">No projects match the selected filters.</p>
          ) : (
            filteredProjects.map((data) => {
              const thumbnailVideo = findThumbnailVideo(data);
              return (
                <div key={data.slug} className="po_item">
                  {thumbnailVideo ? (
                    <video
                      src={thumbnailVideo}
                      poster={data.images[0]}
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                  ) : data.images.length > 0 ? (
                    <img src={data.images[0]} alt="" />
                  ) : (
                    <div className="po_item_noimg">
                      <FaFileAlt aria-hidden="true" />
                      <span>Case Study</span>
                    </div>
                  )}
                  <div className="content">
                    <p>{data.title}</p>
                    <Link to={`/portfolio/${data.slug}`}>view project</Link>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </Container>
    </HelmetProvider>
  );
};
