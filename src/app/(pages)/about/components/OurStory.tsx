'use client'

import { Container } from 'react-bootstrap'
import { FaArrowRight, FaIndustry, FaUserTie } from 'react-icons/fa'

const milestones = [
  {
    year: '2001',
    title: 'Started at PSG STEP',
    desc: "Began at the Science & Technology Entrepreneurial Park, Coimbatore, one of India's pioneering technology incubation centres.",
  },
  {
    year: '2004',
    title: 'Private Limited Company',
    desc: 'Incorporated as G-Net Solutions Pvt. Ltd., growing beyond web design and hosting.',
  },
  {
    year: 'Today',
    title: 'Our Own Premises',
    desc: 'Operating from Lakshmi Nagar, Thanneer Pandal, near TIDEL Park, Coimbatore.',
  },
]

const platforms = [
  {
    name: 'Texspares',
    desc: 'A leading B2B marketplace serving the textile spinning spare parts sector.',
    url: 'https://www.texspares.com',
    label: 'www.texspares.com',
  },
  {
    name: 'Foundry Jobs',
    desc: 'A recruitment platform connecting foundry professionals with employers across the industry.',
    url: 'https://www.foundryjobs.in',
    label: 'www.foundryjobs.in',
  },
]

export default function OurStory() {
  return (
    <section className="our-story">
      <Container>
        <div className="head">
          <span className="eyebrow">Since 2001</span>
          <h2>Our Journey</h2>
          <p>
            From a web design and hosting company to a complete technology partner for websites,
            custom software, business email, e-commerce, digital marketing and AI chatbots. We have
            delivered <strong>1000+ websites and digital projects</strong> for clients ranging from
            start-ups to established enterprises.
          </p>
        </div>

        <div className="glow-panel">
          <ol className="timeline">
            {milestones.map((item) => (
              <li key={item.year}>
                <span className="dot" aria-hidden="true" />
                <div className="card-glass">
                  <span className="ghost" aria-hidden="true">{item.year}</span>
                  <span className="year">{item.year}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="head">
          <span className="eyebrow">Built and managed by us</span>
          <h2>Our Industry Platforms</h2>
        </div>

        <div className="platforms">
          {platforms.map((item) => (
            <a key={item.name} className="platform" href={item.url} target="_blank" rel="noopener noreferrer">
              <span className="icon">
                {item.name === 'Texspares' ? <FaIndustry /> : <FaUserTie />}
              </span>
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
              <span className="visit">
                {item.label} <FaArrowRight />
              </span>
            </a>
          ))}
        </div>

        <div className="leader">
          <div className="identity">
            <div className="monogram" aria-hidden="true">GR</div>
            <h3>Mr. G. Ramesh</h3>
            <span>Founder &amp; Managing Director</span>
          </div>
          <div className="bio">
            <span className="eyebrow">Leadership</span>
            <p className="lead-line">
              A first-generation entrepreneur who saw the potential of digital technology early.
            </p>
            <p>
              A distinguished alumnus of the PSG Institutions, Mr. Ramesh gained experience in the
              textile and foundry sectors before founding G-Net. His focus on innovation, customer
              value and long-term relationships has taken the company from web services to a
              diversified technology enterprise.
            </p>
            <ul>
              <li>B.Com., PSG College of Arts &amp; Science</li>
              <li>MBA, PSG College of Technology</li>
            </ul>
          </div>
        </div>
      </Container>

      <style jsx>{`
        .our-story {
          padding: 24px 0 40px;
          background: linear-gradient(180deg, #f4fbf9, #ffffff);
        }
        .head {
          max-width: 760px;
          margin: 0 auto 24px;
          text-align: center;
        }
        .eyebrow {
          display: inline-block;
          margin-bottom: 4px;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #0f8f76;
        }
        h2 {
          font-size: 34px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 8px;
        }
        p {
          font-size: 16px;
          line-height: 1.75;
          color: #475569;
          margin: 0;
        }
        h3 {
          font-size: 20px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 8px;
        }
        .glow-panel {
          margin-bottom: 40px;
          padding: 24px 24px 24px;
          border-radius: 28px;
          background: radial-gradient(circle at 50% 55%, #17335c, #0b1222 72%);
        }
        .timeline {
          position: relative;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .timeline::before {
          content: '';
          position: absolute;
          top: 10px;
          left: 0;
          right: 0;
          height: 4px;
          border-radius: 4px;
          background: linear-gradient(90deg, #43cea2, #4aa8ff);
          box-shadow: 0 0 18px 3px rgba(67, 206, 162, 0.55);
          transform-origin: left;
          animation: draw 1.8s ease-out both;
        }
        .timeline li {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .dot {
          position: relative;
          width: 24px;
          height: 24px;
          margin-bottom: 20px;
          border-radius: 50%;
          background: #ffffff;
          animation: pulse 2.4s ease-in-out infinite;
        }
        .card-glass {
          position: relative;
          overflow: hidden;
          flex: 1;
          width: 100%;
          padding: 20px 22px 28px;
          border-radius: 22px;
          background: rgba(255, 255, 255, 0.07);
          border: 1px solid rgba(255, 255, 255, 0.18);
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .card-glass:hover {
          transform: translateY(-8px);
          border-color: #43cea2;
          box-shadow: 0 0 34px rgba(67, 206, 162, 0.35);
        }
        .card-glass h3 {
          color: #ffffff;
        }
        .card-glass p {
          position: relative;
          color: #cbd5e1;
        }
        .ghost {
          position: absolute;
          right: 8px;
          bottom: -14px;
          font-size: 86px;
          font-weight: 800;
          line-height: 1;
          color: rgba(255, 255, 255, 0.05);
        }
        .year {
          display: block;
          font-size: 40px;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 8px;
          color: #43cea2;
        }
        @keyframes draw {
          from {
            transform: scaleX(0);
          }
        }
        @keyframes pulse {
          0%,
          100% {
            box-shadow: 0 0 14px 5px rgba(67, 206, 162, 0.85);
          }
          50% {
            box-shadow: 0 0 26px 12px rgba(67, 206, 162, 0.6);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .timeline::before,
          .dot {
            animation: none;
          }
        }
        .platforms {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          margin-bottom: 40px;
        }
        .platform {
          display: block;
          padding: 24px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-top: 5px solid #43cea2;
          border-radius: 20px;
          text-decoration: none;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .platform:hover,
        .platform:focus-visible {
          transform: translateY(-6px);
          box-shadow: 0 22px 48px rgba(24, 90, 157, 0.16);
        }
        .icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 56px;
          height: 56px;
          margin-bottom: 12px;
          border-radius: 16px;
          font-size: 24px;
          color: #ffffff;
          background: linear-gradient(135deg, #43cea2, #185a9d);
        }
        .visit {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 18px;
          font-weight: 700;
          color: #185a9d;
        }
        .leader {
          display: grid;
          grid-template-columns: 320px 1fr;
          overflow: hidden;
          border-radius: 28px;
          background: #0f172a;
        }
        .identity {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 28px 24px;
          text-align: center;
          color: #ffffff;
          background: linear-gradient(150deg, #43cea2, #185a9d);
        }
        .monogram {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 130px;
          height: 130px;
          margin-bottom: 22px;
          border-radius: 50%;
          font-size: 44px;
          font-weight: 800;
          letter-spacing: 0.04em;
          border: 2px solid rgba(255, 255, 255, 0.7);
          box-shadow: 0 0 0 12px rgba(255, 255, 255, 0.12);
        }
        .identity h3 {
          color: #ffffff;
          font-size: 24px;
        }
        .bio {
          padding: 30px 36px;
        }
        .bio .eyebrow {
          color: #43cea2;
        }
        .bio p {
          color: #cbd5e1;
        }
        .bio .lead-line {
          font-size: 24px;
          line-height: 1.45;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 16px;
        }
        .bio ul {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          list-style: none;
          padding: 0;
          margin: 26px 0 0;
        }
        .bio li {
          padding: 8px 18px;
          border-radius: 40px;
          font-size: 14px;
          color: #d1fae5;
          border: 1px solid rgba(67, 206, 162, 0.5);
        }
        @media (max-width: 992px) {
          .platforms,
          .leader {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 767px) {
          .our-story {
            padding: 20px 0 32px;
          }
          h2 {
            font-size: 28px;
          }
          .glow-panel {
            margin-bottom: 32px;
            padding: 22px 16px;
          }
          .timeline {
            grid-template-columns: 1fr;
          }
          .timeline::before {
            display: none;
          }
          .dot {
            margin-bottom: 20px;
          }
          .platforms {
            margin-bottom: 32px;
          }
          .bio {
            padding: 32px 24px;
          }
        }
      `}</style>
    </section>
  )
}
