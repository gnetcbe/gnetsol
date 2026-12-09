'use client'

import sec2 from '@/assets/img/about/abt.jpg'
import Image from 'next/image'
import { Col, Container, Row } from 'react-bootstrap'

const AboutUs = () => {
  return (
    <section className="intro">
      <Container>
        <Row className="gy-5 gx-lg-5">
          <Col lg={5}>
            <div className="photo">
              <div className="frame">
                <Image src={sec2} alt="g-net solutions -A global custom software development company" priority />
              </div>
              <div className="badge-card">
                <strong>25+</strong>
                <span>Years of experience</span>
              </div>
            </div>
          </Col>
          <Col lg={7}>
            <span className="eyebrow">Coimbatore Web Development Company, India</span>
            <h1>
              g-net <span className="accent">solutions</span>
            </h1>
            <p className="lead-text" data-aos="fade-left" data-aos-duration={700}>
              G-Net Solutions Coimbatore Pvt. Ltd. is a <strong>technology-driven digital solutions company</strong> headquartered in Coimbatore, Tamil Nadu, with over two decades of experience in delivering innovative web, software, and digital transformation solutions to businesses across industries.
            </p>
            <p data-aos="fade-left" data-aos-duration={700}>
              Established in 2001 and incorporated as a Private Limited Company in 2004, G-Net has consistently evolved alongside changing technologies and business requirements. From its inception as a web design and hosting company, the organization has grown into a comprehensive technology partner offering a broad portfolio of services, including website development, custom software solutions, business email services, e-commerce platforms, digital marketing, and AI-powered chatbot solutions.
            </p>
            <p data-aos="fade-left" data-aos-duration={700}>
              Over the years, G-Net has successfully delivered 500+ websites, web applications, and business software solutions, enabling organizations to enhance their operational efficiency, strengthen customer engagement, and accelerate digital growth. The company&apos;s commitment to quality, innovation, and customer-centric service has earned the trust of clients ranging from start-ups and SMEs to established enterprises.
            </p>
          </Col>
        </Row>
      </Container>

      <style jsx>{`
        .intro {
          padding: 56px 0 32px;
          overflow: hidden;
        }
        .photo {
          position: relative;
          height: 100%;
          min-height: 520px;
          margin: 0 18px 18px 0;
        }
        .photo::before {
          content: '';
          position: absolute;
          inset: 22px -18px -18px 22px;
          border-radius: 28px;
          background: linear-gradient(135deg, #43cea2, #185a9d);
        }
        .frame {
          position: absolute;
          inset: 0;
          overflow: hidden;
          border-radius: 28px;
        }
        .frame :global(img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .badge-card {
          position: absolute;
          left: 16px;
          bottom: 28px;
          padding: 16px 24px;
          border-radius: 18px;
          background: #ffffff;
          box-shadow: 0 18px 40px rgba(15, 23, 42, 0.22);
        }
        .badge-card strong {
          display: block;
          font-size: 36px;
          line-height: 1.1;
          color: #185a9d;
        }
        .badge-card span {
          color: #475569;
        }
        .eyebrow {
          display: block;
          margin-bottom: 6px;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #0f8f76;
        }
        h1 {
          margin-bottom: 18px;
          font-size: 46px;
          font-weight: 700;
          line-height: 1.15;
          color: #0f172a;
        }
        .accent {
          background: linear-gradient(90deg, #43cea2, #185a9d);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        p {
          margin: 0 0 14px;
          font-size: 16px;
          line-height: 1.75;
          color: #475569;
        }
        .lead-text {
          padding-left: 18px;
          border-left: 4px solid #43cea2;
          font-size: 19px;
        }
        .lead-text strong {
          color: #0f172a;
        }
        @media (max-width: 991px) {
          .photo {
            height: 380px;
            min-height: 0;
          }
        }
        @media (max-width: 576px) {
          .intro {
            padding: 36px 0 20px;
          }
          .photo {
            height: 300px;
          }
          h1 {
            font-size: 34px;
          }
          .lead-text {
            font-size: 17px;
          }
        }
      `}</style>
    </section>
  )
}

export default AboutUs
