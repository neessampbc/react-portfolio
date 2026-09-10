import React from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { meta } from "../../content_option";

export const Terms = () => {
  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title>Terms of Service | {meta.title}</title>
          <meta
            name="description"
            content="Terms of Service for neessam.works and the tools operated on this domain."
          />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4">Terms of Service</h1>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        <Row className="sec_sp pt-0">
          <Col lg="10">
            <p>Last updated: September 2026</p>

            <p>
              These Terms of Service ("Terms") govern your access to and use
              of neessam.works and any subdomains, applications, or tools
              operated on this domain (collectively, the "Site"). The Site is
              owned and operated by Neessam Moustafa ("we," "us," or "our").
              By accessing or using the Site, you agree to be bound by these
              Terms.
            </p>

            <h3 className="color_sec py-4">Who this Site is for</h3>
            <p>
              This Site is primarily a personal portfolio and a set of
              personal tools built and operated by an individual developer.
              Where a subdomain of this Site (for example, a social media
              scheduling tool) connects to a third-party platform such as
              Meta, Threads, TikTok, or Google/YouTube, that connection is
              used to manage the operator's own accounts on those platforms.
              It is not intended, and is not offered, as a public,
              multi-tenant service for unrelated third parties unless
              explicitly stated otherwise on the relevant subdomain.
            </p>

            <h3 className="color_sec py-4">Acceptable use</h3>
            <p>
              You agree not to misuse the Site, including by attempting to
              gain unauthorized access to any system connected to the Site,
              interfering with its normal operation, or using it for any
              unlawful purpose.
            </p>

            <h3 className="color_sec py-4">Third-party services</h3>
            <p>
              Parts of the Site may link to, embed, or authenticate with
              third-party services (for example, Meta/Facebook, Instagram,
              Threads, TikTok, YouTube/Google, or an email delivery
              provider used by the contact form). Your use of those
              third-party services is governed by their own terms and
              privacy policies, not this document.
            </p>

            <h3 className="color_sec py-4">Intellectual property</h3>
            <p>
              Unless otherwise noted, the content, design, and code
              presented on the Site are the property of Neessam Moustafa.
              Project descriptions and work samples are shared for
              portfolio purposes; underlying client work remains the
              property of the respective clients or employers where
              applicable.
            </p>

            <h3 className="color_sec py-4">No warranty</h3>
            <p>
              The Site is provided "as is," without warranties of any kind,
              express or implied. We do not guarantee that the Site or any
              tool operated on it will be uninterrupted, secure, or
              error-free.
            </p>

            <h3 className="color_sec py-4">Limitation of liability</h3>
            <p>
              To the fullest extent permitted by law, Neessam Moustafa
              shall not be liable for any indirect, incidental, or
              consequential damages arising from your use of the Site.
            </p>

            <h3 className="color_sec py-4">Changes to these Terms</h3>
            <p>
              We may update these Terms from time to time. Continued use of
              the Site after changes are posted constitutes acceptance of
              the revised Terms.
            </p>

            <h3 className="color_sec py-4">Contact</h3>
            <p>
              Questions about these Terms can be sent to{" "}
              <a href="mailto:neesssam@gmail.com">neesssam@gmail.com</a>.
            </p>
          </Col>
        </Row>
      </Container>
    </HelmetProvider>
  );
};
