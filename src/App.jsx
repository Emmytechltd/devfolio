import React from 'react'

const NavBar = () => (
  <div className="navbar navbar-expand-lg bg-light navbar-light">
    <div className="container-fluid">
      <a href="#home" className="navbar-brand">DevFolio</a>
      <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarCollapse">
        <span className="navbar-toggler-icon" />
      </button>
      <div className="collapse navbar-collapse justify-content-between" id="navbarCollapse">
        <div className="navbar-nav ml-auto">
          <a href="#home" className="nav-item nav-link active">Home</a>
          <a href="#about" className="nav-item nav-link">About</a>
          <a href="#service" className="nav-item nav-link">Service</a>
          <a href="#experience" className="nav-item nav-link">Experience</a>
          <a href="#portfolio" className="nav-item nav-link">Portfolio</a>
          <a href="#price" className="nav-item nav-link">Price</a>
          <a href="#review" className="nav-item nav-link">Review</a>
          <a href="#team" className="nav-item nav-link">Team</a>
          <a href="#blog" className="nav-item nav-link">Blog</a>
          <a href="#contact" className="nav-item nav-link">Contact</a>
        </div>
      </div>
    </div>
  </div>
)

const SectionWrapper = ({ id, children }) => (
  <section id={id}>
    {children}
  </section>
)

export default function App() {
  return (
    <div>
      <NavBar />

      <div className="hero" id="home">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="col-sm-12 col-md-6">
              <div className="hero-content">
                <div className="hero-text">
                  <p>I'm</p>
                  <h1>Kate Winslet</h1>
                  <h2></h2>
                  <div className="typed-text">Web Designer, Web Developer, Front End Developer, Apps Designer, Apps Developer</div>
                </div>
                <div className="hero-btn">
                  <a className="btn" href="#contact">Hire Me</a>
                  <a className="btn" href="#contact">Contact Me</a>
                </div>
              </div>
            </div>
            <div className="col-sm-12 col-md-6 d-none d-md-block">
              <div className="hero-image">
                <img src="img/hero.png" alt="Hero Image" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="about wow fadeInUp" data-wow-delay="0.1s" id="about">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="about-img">
                <img src="img/about.jpg" alt="About" />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="about-content">
                <div className="section-header text-left">
                  <p>Learn About Me</p>
                  <h2>10 Years Experience</h2>
                </div>
                <div className="about-text">
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus nec pretium mi.</p>
                </div>
                <a className="btn" href="#">Learn More</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="service" id="service">
        <div className="container">
          <div className="section-header text-center wow zoomIn" data-wow-delay="0.1s">
            <p>What I do</p>
            <h2>Awesome Quality Services</h2>
          </div>
          <div className="row">
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.0s">
              <div className="service-item">
                <div className="service-icon"><i className="fa fa-laptop" /></div>
                <div className="service-text">
                  <h3>Web Design</h3>
                </div>
              </div>
            </div>
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.2s">
              <div className="service-item">
                <div className="service-icon"><i className="fa fa-laptop-code" /></div>
                <div className="service-text">
                  <h3>Web Development</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="portfolio" className="portfolio">
        <div className="container">
          <div className="section-header text-center wow zoomIn" data-wow-delay="0.1s">
            <p>My Portfolio</p>
            <h2>My Excellent Portfolio</h2>
          </div>
          <div className="row portfolio-container">
            <div className="col-lg-4 col-md-6 col-sm-12 portfolio-item filter-1">
              <div className="portfolio-wrap">
                <div className="portfolio-img"><img src="img/portfolio-1.jpg" alt="" /></div>
                <div className="portfolio-text">
                  <h3>eCommerce Website</h3>
                  <a className="btn" href="img/portfolio-1.jpg" data-lightbox="portfolio">+</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="contact" id="contact">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h2>Contact</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="footer wow fadeIn" data-wow-delay="0.3s">
        <div className="container-fluid">
          <div className="container">
            <div className="footer-info">
              <h2>Kate Winslet</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
