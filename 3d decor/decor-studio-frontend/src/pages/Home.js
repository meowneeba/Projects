import { Link } from 'react-router-dom'

export default function Home() {

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Where every piece tells a story and every <br />
            corner reflects your <span className="unique-style">unique style</span>
          </h1>
          <p>
            Transform your living space with our realistic 3D room visualization.
          </p>
          <Link to="/category" className="hero-btn">
            Start Designing
          </Link>
        </div>
      </section>

      {/* Why Choosing Us Section */}
      <section className="why-choose-us">
        <h2>Why <br /> Choosing Us</h2>
        <div className="features">
          <div className="feature">
            <h3>Advanced 3D Visualization</h3>
            <p>Experience your room design in 3D before making any purchases or changes. We provide photorealistic renderings of your space.</p>
          </div>
          <div className="feature">
            <h3>Simple Interface for Everyone</h3>
            <p>The user-friendly design ensures anyone can create beautiful room designs without needing technical or design experience.</p>
          </div>
          <div className="feature">
            <h3>Smart Workflow for Results</h3>
            <p>From selection to preview, the entire process is optimized to save time and deliver high-quality room visuals with just a few clicks.</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <p className="section-tag">OUR FEATURES</p>
        <h2 className="section-title">What makes <br /> connections unique</h2>
        <div className="features-grid">
          <div className="feature-card">
            <img src="/features-img/Personalized 3D Room View.png" alt="Feature 1" />
            <h3>Personalized 3D Room View</h3>
            <p>Users input room type, size, theme, and decor choices. Our system generates a realistic 3D view that matches their preferences, helping them visualize the final look.</p>
          </div>
          <div className="feature-card">
            <img src="/features-img/plans.png" alt="Feature 1" />
            <h3>Free Trials with Flexible Subscription</h3>
            <p>Each user gets 5 free 3D room generations to explore the platform. After that, they can subscribe on a weekly, monthly, or yearly basis to continue designing.</p>
          </div>
          <div className="feature-card">
            <img src="/features-img/comparison.jpg" alt="Feature 3" />
            <h3>Download High-Quality 3D Previews</h3>
            <p>Users can download a high-resolution image of each generated 3D room. Ideal for reference, planning, or sharing with others.</p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="our-experience">
        <div className="experience-image">
          <div className="image-bg"></div>
          <img src="/rooms imgs/bg image.jpg" alt="Experience" />
        </div>
        <div className="experience-content">
          <p className="small-title">EXPERIENCES</p>
          <h2 className="experiencemain-title">We provide you the best experience</h2>
          <p className="description">
            With our cutting-edge 3D visualization technology and AI-powered design suggestions, we're dedicated to help thousands of customers transform their spaces. Our platform is designed to make interior decorating accessible, affordable, and stress-free for everyone.
          </p>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <p className="testimonials-tag">TESTIMONIALS</p>
        <h2 className="testimonials-title">Our Client Reviews</h2>
        <div className="slider-wrapper">
          <div className="testimonial-slider" id="slider">
            {/* Testimonial Card 1 */}
            <div className="testimonial-card">
              <img src="/rooms imgs/fyp decor (8).jpg" className="testimonial-bg" alt="Room" />
              <div className="client-img">
                <img src="/profile image/anime.jpg" alt="Client" />
              </div>
              <div className="testimonial-content">
                <div className="client-info">
                  <h3>Sarah Johnson</h3>
                  <span>Homeowner</span>
                </div>
                <p>I was skeptical about an online design tool, but 3D Decor Studio blew me away! I redesigned my living room in under an hour, and the 3D preview was amazingly accurate.</p>
                <div className="stars">★★★★★</div>
              </div>
            </div>
            {/* Testimonial Card 2 */}
            <div className="testimonial-card">
              <img src="/rooms imgs/bg image.jpg" className="testimonial-bg" alt="Room" />
              <div className="client-img">
                <img src="/profile image/girl2.jpg" alt="Client" />
              </div>
              <div className="testimonial-content">
                <div className="client-info">
                  <h3>Michael Chen</h3>
                  <span>First-time Apartment Owner</span>
                </div>
                <p>The AI suggestions were game-changing! I had no idea what style I wanted, but after answering a few questions, I got perfect recommendations that matched my taste.</p>
                <div className="stars">★★★★★</div>
              </div>
            </div>
            {/* Testimonial Card 3 */}
            <div className="testimonial-card">
              <img src="/rooms imgs/fyp decor (13).jpg" className="testimonial-bg" alt="Room" />
              <div className="client-img">
                <img src="/profile image/anime2.jpg" alt="Client" />
              </div>
              <div className="testimonial-content">
                <div className="client-info">
                  <h3>Priya Sharma</h3>
                  <span>Interior Design Enthusiast</span>
                </div>
                <p>After my free trials, I immediately purchased a subscription. Being able to see how furniture pieces look together before buying saved me from expensive mistakes.</p>
                <div className="stars">★★★★★</div>
              </div>
            </div>
            {/* Testimonial Card 4 */}
            <div className="testimonial-card">
              <img src="/rooms imgs/fyp decor (12).jpg" className="testimonial-bg" alt="Room" />
              <div className="client-img">
                <img src="/profile image/man1.jpg" alt="Client" />
              </div>
              <div className="testimonial-content">
                <div className="client-info">
                  <h3>David Williams</h3>
                  <span>Real Estate Agent</span>
                </div>
                <p>I use 3D Decor Studio to help stage virtual properties. The realistic renderings help potential buyers envision themselves in the space and have boosted my sales considerably.</p>
                <div className="stars">★★★★★</div>
              </div>
            </div>
            {/* Testimonial Card 5 */}
            <div className="testimonial-card">
              <img src="/rooms imgs/fyp decor (10).jpg" className="testimonial-bg" alt="Room" />
              <div className="client-img">
                <img src="/profile image/girlpaint.jpg" alt="Client" />
              </div>
              <div className="testimonial-content">
                <div className="client-info">
                  <h3>Emma Rodriguez</h3>
                  <span>DIY Enthusiast</span>
                </div>
                <p>The color scheme suggestions are spot on! I was struggling with which paint colors would work in my bedroom, and the AI recommendations gave me the perfect palette.</p>
                <div className="stars">★★★★★</div>
              </div>
            </div>
            {/* Testimonial Card 6 */}
            <div className="testimonial-card">
              <img src="/rooms imgs/fyp decor (11).jpg" className="testimonial-bg" alt="Room" />
              <div className="client-img">
                <img src="/profile image/animeboy.jpg" alt="Client" />
              </div>
              <div className="testimonial-content">
                <div className="client-info">
                  <h3>James Wilson</h3>
                  <span>Home Renovation Blogger</span>
                </div>
                <p>As someone who reviews design tools professionally, I can say that 3D Decor Studio offers the best balance of ease-of-use and realistic results. My followers love seeing the before/after comparisons.</p>
                <div className="stars">★★★★★</div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

