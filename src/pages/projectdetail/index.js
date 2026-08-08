import React, { useEffect, useRef, useState } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import { VscClose } from "react-icons/vsc";
import { dataportfolio, meta } from "../../content_option";

function renderRichText(text) {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((piece, index) => {
    if (piece.startsWith("**") && piece.endsWith("**")) {
      return <strong key={index}>{piece.slice(2, -2)}</strong>;
    }
    if (piece.length > 1 && piece.startsWith("`") && piece.endsWith("`")) {
      return (
        <code key={index} className="pd_inline_code">
          {piece.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={index}>{piece}</React.Fragment>;
  });
}

// A section's body[] is normally an array of paragraph strings, but an entry can mix in
// media objects (images/video/embed/link) so screenshots and clips render right next to the
// paragraph that references them instead of being dumped into one flat gallery up top.
function renderBodyItem(item, key, onImageClick) {
  if (typeof item === "string") {
    return <p key={key}>{renderRichText(item)}</p>;
  }

  switch (item.media) {
    case "images":
      return (
        <Row className="pd_inline_media mb-4" key={key}>
          {item.items.map((image, i) => (
            <Col
              md={item.items.length > 1 ? "6" : "12"}
              className="pd_gallery_item mb-3"
              key={i}
            >
              <img
                src={image.src}
                alt={image.alt || ""}
                className="img-fluid pd_lightbox_trigger"
                onClick={() => onImageClick(image.src, image.alt || "")}
              />
            </Col>
          ))}
        </Row>
      );
    case "video":
      return (
        <div className="pd_inline_media pd_gallery_item mb-4" key={key}>
          <video controls className="img-fluid" src={item.src} />
        </div>
      );
    case "embed":
      return (
        <div className="pd_inline_media mb-4" key={key}>
          <div className="pd_embed_wrapper">
            <iframe
              src={item.url}
              title={item.label || ""}
              allow="autoplay; fullscreen"
              allowFullScreen
              frameBorder="0"
            />
          </div>
        </div>
      );
    case "link":
      return (
        <a
          key={key}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="ac_btn btn pd_inline_link d-inline-block mb-4"
        >
          {item.label}
          <div className="ring one"></div>
          <div className="ring two"></div>
          <div className="ring three"></div>
        </a>
      );
    case "code":
      return (
        <pre className="pd_code_block mb-4" key={key}>
          <code>{item.code}</code>
        </pre>
      );
    default:
      return null;
  }
}

// Standard lightbox interaction pattern: clicking the backdrop or the close button (or
// pressing Escape) closes the overlay, but clicking the image itself does not, since that's
// the element the user actually clicked to open the preview in the first place.
function Lightbox({ image, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="pd_lightbox_overlay"
      role="dialog"
      aria-modal="true"
      aria-label={image.alt || "Image preview"}
      onClick={onClose}
    >
      <button
        type="button"
        ref={closeButtonRef}
        className="pd_lightbox_close"
        aria-label="Close image preview"
        onClick={onClose}
      >
        <VscClose />
      </button>
      <figure
        className="pd_lightbox_content"
        onClick={(event) => event.stopPropagation()}
      >
        <img src={image.src} alt={image.alt || ""} className="pd_lightbox_image" />
        {image.alt && (
          <figcaption className="pd_lightbox_caption">{image.alt}</figcaption>
        )}
      </figure>
    </div>
  );
}

export const ProjectDetail = () => {
  const { slug } = useParams();
  const entry = dataportfolio.find((item) => item.slug === slug);
  const [lightboxImage, setLightboxImage] = useState(null);

  const openLightbox = (src, alt) => setLightboxImage({ src, alt });
  const closeLightbox = () => setLightboxImage(null);

  if (!entry) {
    return (
      <HelmetProvider>
        <Container className="About-header">
          <Helmet>
            <meta charSet="utf-8" />
            <title>Project Not Found | {meta.title}</title>
            <meta name="description" content={meta.description} />
          </Helmet>
          <Row className="mb-5 mt-3 pt-md-3">
            <Col lg="8">
              <h1 className="display-4 mb-4">Project not found</h1>
              <hr className="t_border my-4 ml-0 text-left" />
              <p>We could not find a project at this address.</p>
              <p>
                <Link to="/portfolio">Back to Portfolio</Link>
              </p>
            </Col>
          </Row>
        </Container>
      </HelmetProvider>
    );
  }

  const hasVideo = Boolean(entry.video);
  const embedLinks = entry.links.filter((link) => Boolean(link.embedUrl));
  const hasGallery = entry.images.length > 0 || hasVideo || embedLinks.length > 0;
  // Once an entry places its screenshots/video/embed inline (see renderBodyItem), skip the flat
  // top gallery entirely instead of showing the same media twice. Code blocks and plain links
  // don't have a flat-gallery equivalent, so their presence alone shouldn't suppress it, that
  // would silently hide a top-level video/image on entries that only added inline code snippets.
  const hasInlineMedia = entry.sections.some((section) =>
    section.body.some(
      (item) =>
        typeof item !== "string" &&
        ["images", "video", "embed"].includes(item.media)
    )
  );

  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title>
            {entry.title} | {meta.title}
          </title>
          <meta name="description" content={entry.description} />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <Link to="/portfolio" className="pd_back_link d-inline-block mb-3">
              Back to Portfolio
            </Link>
            <h1 className="display-4 mb-4">{entry.title}</h1>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>

        <Row className="sec_sp">
          <Col lg="8">
            {entry.meta.length > 0 && (
              <div className="pd_meta mb-4">
                {entry.meta.map((item, i) => (
                  <p key={i}>
                    <strong>{item.label}:</strong> {item.value}
                  </p>
                ))}
              </div>
            )}

            {hasGallery && !hasInlineMedia && (
              <Row className="pd_gallery mb-4">
                {entry.images.map((image, i) => (
                  <Col md="6" className="pd_gallery_item mb-4" key={`image-${i}`}>
                    <img
                      src={image}
                      alt={`${entry.title} screenshot ${i + 1}`}
                      className="img-fluid pd_lightbox_trigger"
                      onClick={() =>
                        openLightbox(image, `${entry.title} screenshot ${i + 1}`)
                      }
                    />
                  </Col>
                ))}
                {hasVideo && (
                  <Col md="12" className="pd_gallery_item mb-4">
                    <video controls className="img-fluid" src={entry.video} />
                  </Col>
                )}
                {embedLinks.map((link, i) => (
                  <Col md="12" className="pd_gallery_item mb-4" key={`embed-${i}`}>
                    <div className="pd_embed_wrapper">
                      <iframe
                        src={link.embedUrl}
                        title={link.label}
                        allow="autoplay; fullscreen"
                        allowFullScreen
                        frameBorder="0"
                      />
                    </div>
                  </Col>
                ))}
              </Row>
            )}

            <p className="lead">{entry.description}</p>

            {entry.sections.length > 0 &&
              entry.sections.map((section, i) => (
                <div key={i}>
                  <h3 className="color_sec py-4">{section.heading}</h3>
                  {section.body.map((item, j) =>
                    renderBodyItem(item, j, openLightbox)
                  )}
                </div>
              ))}

            {entry.links.length > 0 && (
              <div className="pd_resource_links d-flex flex-wrap mt-4">
                {entry.links.map((link, i) => (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ac_btn btn"
                  >
                    {link.label}
                    <div className="ring one"></div>
                    <div className="ring two"></div>
                    <div className="ring three"></div>
                  </a>
                ))}
              </div>
            )}

            <p className="mt-5">
              <Link to="/portfolio">Back to Portfolio</Link>
            </p>
          </Col>
        </Row>
      </Container>
      {lightboxImage && <Lightbox image={lightboxImage} onClose={closeLightbox} />}
    </HelmetProvider>
  );
};
