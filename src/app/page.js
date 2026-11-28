
export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <a href="#" className="logo">Pranjal<span>.</span></a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#work">Selected Work</a>
          <a href="#services">Services</a>
        </div>

        <a href="#contact" className="nav-button">
          LET'S TALK ↗
        </a>
      </nav>

      <section className="hero">
        <p className="eyebrow">
          CREATIVE STRATEGIST & DIGITAL CREATOR
        </p>

        <h1>
          Ideas worth
          <br />
          <span>seeing.</span> Stories worth
          <br />
          remembering.
        </h1>

        <div className="hero-bottom">
          <p>
            I create meaningful digital experiences
            through creativity, strategy and storytelling.
          </p>

          <a href="#work" className="discover">
            DISCOVER MY WORK ↓
          </a>
        </div>

        <div className="hero-image">
          <div className="image-caption">
            <span>INDEPENDENT CREATIVE</span>
            <span>AVAILABLE FOR PROJECTS ↗</span>
          </div>
        </div>

        <div className="hero-footer">
          <span>BASED IN INDIA</span>
          <span>SCROLL TO EXPLORE ↓</span>
          <span>© 2026 AARYA MEHTA</span>
        </div>
      </section>

<section className="about-section" id="about">
  <div className="section-label">
    <span>01 / ABOUT ME</span>
    <span>A LITTLE INTRODUCTION</span>
  </div>

  <div className="about-grid">
    <div className="about-photo">
      <img
        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900"
        alt="Creative portrait"
      />
      <span className="photo-note">THE PERSON BEHIND THE IDEAS.</span>
    </div>

    <div className="about-content">
      <p className="eyebrow">HELLO, I'M AARYA</p>

      <h2>
        Creativity is not
        just what I do.
        <span> It's how I see the world.</span>
      </h2>

      <p className="about-description">
        I'm a creative strategist and digital creator
        passionate about turning thoughtful ideas into
        meaningful experiences.

        I enjoy exploring the intersection of storytelling,
        visual design and digital culture to create work
        that feels both purposeful and memorable.
      </p>

      <div className="about-details">
        <div>
          <strong>01</strong>
          <span>Creative Strategy</span>
        </div>
        <div>
          <strong>02</strong>
          <span>Visual Storytelling</span>
        </div>
        <div>
          <strong>03</strong>
          <span>Digital Experiences</span>
        </div>
      </div>

      <a href="#contact" className="discover">
        LET'S CONNECT ↗
      </a>
    </div>
  </div>
</section>

<section className="work-section" id="work">
  <div className="section-label">
    <span>02 / SELECTED WORK</span>
    <span>A FEW THINGS I'VE CREATED</span>
  </div>

  <div className="work-heading">
    <h2>
      A collection of
      <span> ideas brought to life.</span>
    </h2>
    <p>
      Different stories. Different perspectives.
      One creative approach.
    </p>
  </div>

  <div className="work-grid">

    <article className="work-card">
      <div className="work-image">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000"
          alt="Fashion editorial campaign"
        />
        <span className="work-number">01</span>
      </div>
      <div className="work-info">
        <div>
          <h3>Softly Studio</h3>
          <p>Fashion Campaign · Art Direction</p>
        </div>
        <span className="work-arrow">↗</span>
      </div>
    </article>

    <article className="work-card">
      <div className="work-image">
        <img
          src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1000"
          alt="Product branding campaign"
        />
        <span className="work-number">02</span>
      </div>
      <div className="work-info">
        <div>
          <h3>Object & Form</h3>
          <p>Brand Identity · Visual Strategy</p>
        </div>
        <span className="work-arrow">↗</span>
      </div>
    </article>

    <article className="work-card work-card-wide">
      <div className="work-image">
        <img
          src="https://images.unsplash.com/photo-1531058020387-3be344556be6?w=1400"
          alt="Creative event visual campaign"
        />
        <span className="work-number">03</span>
      </div>
      <div className="work-info">
        <div>
          <h3>Beyond The Frame</h3>
          <p>Creative Direction · Digital Storytelling</p>
        </div>
        <span className="work-arrow">↗</span>
      </div>
    </article>

  </div>

  <p className="work-note">
    SELECTED CONCEPT PROJECTS · CREATED FOR PORTFOLIO DEMONSTRATION
  </p>
</section>
<section className="services-section" id="services">
  <div className="section-label">
    <span>03 / WHAT I DO</span>
    <span>WAYS WE CAN WORK TOGETHER</span>
  </div>

  <div className="services-heading">
    <h2>Turning ideas into <span>impactful work.</span></h2>
    <p>Thoughtful creative services for brands and people who want to stand out.</p>
  </div>

  <div className="services-list">
    <article className="service-item">
      <span className="service-number">01</span>
      <div>
        <h3>Creative Strategy</h3>
        <p>Building clear creative directions that connect ideas with the right audience.</p>
      </div>
      <span className="service-symbol">↗</span>
    </article>

    <article className="service-item">
      <span className="service-number">02</span>
      <div>
        <h3>Visual Storytelling</h3>
        <p>Creating meaningful visual stories through imagery, design and content.</p>
      </div>
      <span className="service-symbol">↗</span>
    </article>

    <article className="service-item">
      <span className="service-number">03</span>
      <div>
        <h3>Personal Branding</h3>
        <p>Helping individuals build a distinctive and consistent digital presence.</p>
      </div>
      <span className="service-symbol">↗</span>
    </article>

    <article className="service-item">
      <span className="service-number">04</span>
      <div>
        <h3>Digital Experiences</h3>
        <p>Bringing creative ideas to life through engaging digital experiences.</p>
      </div>
      <span className="service-symbol">↗</span>
    </article>
  </div>
</section>
<section className="contact-section" id="contact">
  <p className="eyebrow">04 / HAVE A PROJECT IN MIND?</p>

  <h2>Let's create something <span>meaningful.</span></h2>

  <p className="contact-description">
    Have an idea, collaboration or opportunity in mind?
    I'd love to hear about it.
  </p>

  <a href="mailto:hello@example.com" className="contact-button">
    LET'S TALK <span>↗</span>
  </a>

  <div className="contact-bottom">
    <span>OPEN TO CREATIVE COLLABORATIONS</span>
    <span>BASED IN INDIA · WORKING WORLDWIDE</span>
  </div>
</section>

<footer className="site-footer">
  <a href="#" className="footer-logo">aarya<span>.</span></a>
  <p>Independent creative. Thoughtful by design.</p>
  <span>© 2026 AARYA MEHTA · CONCEPT PORTFOLIO</span>
</footer>



    </main>
  );
}
