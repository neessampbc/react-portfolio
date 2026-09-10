import React from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { meta } from "../../content_option";

export const Privacy = () => {
  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title>Privacy Policy | {meta.title}</title>
          <meta
            name="description"
            content="Privacy Policy for neessam.works and the tools operated on this domain."
          />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4">Privacy Policy</h1>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        <Row className="sec_sp pt-0">
          <Col lg="10">
            <p>Last updated: September 2026</p>

            <p>
              This Privacy Policy explains what information is collected on
              neessam.works and any subdomains or tools operated on this
              domain (collectively, the "Site"), and how that information
              is used. The Site is owned and operated by Neessam Moustafa.
            </p>

            <h3 className="color_sec py-4">Information collected through this Site</h3>
            <p>
              The portfolio itself does not use analytics or advertising
              cookies. The contact form collects the name, email address,
              and message you choose to submit, and sends that information
              via a transactional email service (EmailJS) so it can be
              read and replied to. That information is not sold, rented,
              or used for advertising.
            </p>

            <h3 className="color_sec py-4">Social media integrations</h3>
            <p>
              Certain subdomains of this Site operate as the authorized
              redirect destination for OAuth applications registered with
              third-party platforms, including Meta (Facebook, Instagram),
              Threads, TikTok, and Google/YouTube. These applications are
              used to connect and manage the operator's own accounts on
              those platforms through a self-hosted tool. When an OAuth
              connection is authorized, the relevant platform issues an
              access token used solely to read or publish content on the
              authorized account; this Site does not use that access to
              collect data about other users of those platforms, and does
              not sell or share platform data with third parties beyond
              what is necessary to operate the tool itself.
            </p>

            <h3 className="color_sec py-4">Data retention</h3>
            <p>
              Contact form submissions are retained only as long as needed
              to respond to the inquiry. Access tokens for connected social
              accounts are stored only for as long as the corresponding
              integration remains connected, and can be revoked at any time
              from the relevant platform's own account settings.
            </p>

            <h3 className="color_sec py-4">Your rights</h3>
            <p>
              You may request that any personal information you submitted
              through the contact form be deleted by emailing the address
              below. You can disconnect any third-party platform
              integration at any time through that platform's own app
              permissions settings.
            </p>

            <h3 className="color_sec py-4">Changes to this Policy</h3>
            <p>
              We may update this Privacy Policy from time to time. The
              "Last updated" date above reflects the most recent revision.
            </p>

            <h3 className="color_sec py-4">Contact</h3>
            <p>
              Questions about this Privacy Policy can be sent to{" "}
              <a href="mailto:neesssam@gmail.com">neesssam@gmail.com</a>.
            </p>
          </Col>
        </Row>
      </Container>
    </HelmetProvider>
  );
};
