import React, { useMemo, useState } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { dataportfolio, meta } from "../../content_option";

export const Portfolio = () => {
  const categories = [
    "All",
    "Business",
    "Ecommerce",
    "Healthcare",
    "Enquiry",
    "Education",
    "Real Estate",
    "Travel",
    "News",
  ];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPortfolio = useMemo(() => {
    if (activeCategory === "All") return dataportfolio;
    return dataportfolio.filter(
      (item) => item.category && item.category === activeCategory
    );
  }, [activeCategory]);

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Business":
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
          </svg>
        );
      case "Ecommerce":
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
        );
      case "Healthcare":
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
          </svg>
        );
      case "Enquiry":
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        );
      case "Education":
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
          </svg>
        );
      case "Real Estate":
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
        );
      case "Travel":
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
          </svg>
        );
      case "News":
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <path d="M16 8h2"></path>
            <path d="M16 12h2"></path>
            <path d="M16 16h2"></path>
            <path d="M6 8h6v8H6z"></path>
          </svg>
        );
      default:
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
            <polyline points="2 17 12 22 22 17"></polyline>
            <polyline points="2 12 12 17 22 12"></polyline>
          </svg>
        );
    }
  };

  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> Portfolio | {meta.title} </title>{" "}
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className=" mt-5 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4"> Portfolio </h1>{" "}
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        <Row className="mb-5">
          <Col lg="12">
            <div className="portfolio_filters">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter_btn ${
                    activeCategory === cat ? "active" : ""
                  }`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Col>
        </Row>
        <div className="portfolio_grid">
          {filteredPortfolio.map((data, i) => {
            return (
              <div key={i} className="portfolio_card_container">
                <div className="portfolio_card_inner">
                  {/* Front Side: Details */}
                  <div className="portfolio_card_front">
                    <div className="card_glow_blob"></div>
                    <div className="card_header">
                      <span className="card_category_badge">{data.category || "Project"}</span>
                      <div className="card_tech_icon">
                        {getCategoryIcon(data.category)}
                      </div>
                    </div>
                    <div className="card_body">
                      <h3 className="card_title">{data.title}</h3>
                      <p className="card_description">{data.description}</p>
                    </div>
                    <div className="card_tech_footer">
                      <div className="card_tech_list">
                        {data.tech && data.tech.split(",").map((tech, idx) => (
                          <span key={idx} className="tech_pill">
                            {tech.trim()}
                          </span>
                        ))}
                      </div>
                      <div className="card_flip_hint">
                        <span>Hover to view preview</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Back Side: Image & Call to Action */}
                  <div 
                    className="portfolio_card_back"
                    style={{ backgroundImage: `url(${data.img})` }}
                  >
                    <div className="card_back_overlay"></div>
                    <div className="card_back_content">
                      <span className="card_back_category">{data.category || "Project"}</span>
                      <h3 className="card_back_title">{data.title}</h3>
                      <a
                        href={data.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="card_action_btn"
                      >
                        <span>View Project</span>
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </HelmetProvider>
  );
};
