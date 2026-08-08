import React from "react";
import "./style.css";
import "../portfolio/style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  dataabout,
  meta,
  worktimeline,
  skills,
  services,
} from "../../content_option";

// Maps a company/skill/service to the tag(s) it actually corresponds to in dataportfolio's
// existing taxonomy (src/content_option.js), so these become deep links into the Portfolio
// page's tag filter instead of plain text. Only entries with a genuine, non-empty match are
// listed here; anything absent from these maps intentionally renders as plain text (see render
// logic below).
const COMPANY_TAG_MAP = {
  "Perpetual Learning": ["Perpetual Learning"],
  "Food4Education": ["Food4Education"],
  "Makani": ["Makani"],
  // CodePath has no dedicated portfolio tag of its own - those projects are consolidated
  // under the broader "AI Engineering" tag instead, so the chip still reads "CodePath"
  // (matching the timeline's company name) but filters by the tag that's actually applied.
  "CodePath": ["AI Engineering"],
};

const SKILL_TAG_MAP = {
  "JavaScript / TypeScript": ["Frontend", "Full-Stack"],
  "React": ["Frontend"],
  "PHP / Laravel": ["Backend"],
  "Python": ["AI Engineering"],
  "SQL": ["Backend"],
  "DevOps (Ansible, Docker, Kubernetes, AWS)": ["DevOps"],
  "Figma / UI-UX Design": ["Design"],
};

const SERVICE_TAG_MAP = {
  "Full-Stack Engineering": ["Full-Stack"],
  "UI/UX Design": ["Design"],
  "AI/ML Engineering": ["AI Engineering"],
  "DevOps & Automation": ["DevOps"],
};

// Tag values can contain spaces (e.g. "Perpetual Learning"), so each one is encoded
// individually before being joined into the query string.
const portfolioFilterLink = (tags) =>
  `/portfolio?tags=${tags.map(encodeURIComponent).join(",")}`;

export const About = () => {
  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> About | {meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4">About me</h1>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        <Row className="sec_sp">
          <Col lg="5">
            <h3 className="color_sec py-4">{dataabout.title}</h3>
          </Col>
          <Col lg="7" className="d-flex align-items-center">
            <div>
              {dataabout.aboutme.map((block, i) => {
                if (typeof block === "string") {
                  return <p key={i}>{block}</p>;
                }
                return (
                  <p key={i}>
                    {block.map((segment, j) =>
                      segment.to ? (
                        <Link key={j} to={segment.to}>
                          {segment.text}
                        </Link>
                      ) : (
                        segment.text
                      )
                    )}
                  </p>
                );
              })}
            </div>
          </Col>
        </Row>
        <Row className="sec_sp pt-0">
          <Col lg="5"></Col>
          <Col lg="7">
            <a
              href={dataabout.resumeUrl}
              download
              className="text_2"
            >
              <div id="button_r" className="ac_btn btn">
                Download Resume
                <div className="ring one"></div>
                <div className="ring two"></div>
                <div className="ring three"></div>
              </div>
            </a>
          </Col>
        </Row>
        <Row className=" sec_sp">
          <Col lg="5">
            <h3 className="color_sec py-4">Work Timeline</h3>
          </Col>
          <Col lg="7">
            <table className="table caption-top">
              <tbody>
                {worktimeline.map((data, i) => {
                  const companyTags = COMPANY_TAG_MAP[data.where];
                  const hasProjects = Boolean(
                    data.projectSlugs && data.projectSlugs.length > 0
                  );
                  return (
                    <React.Fragment key={i}>
                      <tr className={hasProjects ? "timeline-row_has-projects" : undefined}>
                        <th scope="row">{data.jobtitle}</th>
                        <td>
                          {companyTags ? (
                            <Link to={portfolioFilterLink(companyTags)}>
                              {data.where}
                            </Link>
                          ) : data.whereUrl ? (
                            <a
                              href={data.whereUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {data.where}
                            </a>
                          ) : (
                            data.where
                          )}
                        </td>
                        <td>{data.date}</td>
                      </tr>
                      {hasProjects && (
                        <tr className="timeline-row_projects">
                          <td colSpan={3}>
                            <Link
                              to={portfolioFilterLink(companyTags || [data.where])}
                              className="po_tag_chip timeline-company-chip"
                            >
                              {data.where}
                            </Link>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </Col>
        </Row>
        <Row className="sec_sp">
          <Col lg="5">
            <h3 className="color_sec py-4">Skills</h3>
          </Col>
          <Col lg="7">
            {skills.map((data, i) => {
              const skillTags = SKILL_TAG_MAP[data.name];
              return (
                <div key={i}>
                  <h3 className="progress-title">
                    {skillTags ? (
                      <Link to={portfolioFilterLink(skillTags)}>
                        {data.name}
                      </Link>
                    ) : (
                      data.name
                    )}
                  </h3>
                  <div className="progress">
                    <div
                      className="progress-bar"
                      style={{
                        width: `${data.value}%`,
                      }}
                    >
                      <div className="progress-value">{data.value}%</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </Col>
        </Row>
        <Row className="sec_sp">
          <Col lang="5">
            <h3 className="color_sec py-4">services</h3>
          </Col>
          <Col lg="7">
            {services.map((data, i) => {
              const serviceTags = SERVICE_TAG_MAP[data.title];
              return (
                <div className="service_ py-4" key={i}>
                  <h5 className="service__title">
                    {serviceTags ? (
                      <Link to={portfolioFilterLink(serviceTags)}>
                        {data.title}
                      </Link>
                    ) : (
                      data.title
                    )}
                  </h5>
                  <p className="service_desc">{data.description}</p>
                </div>
              );
            })}
          </Col>
        </Row>
      </Container>
    </HelmetProvider>
  );
};
