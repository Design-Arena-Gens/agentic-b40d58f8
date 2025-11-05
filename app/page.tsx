export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>🏡 Real Estate Instagram Bundle</h1>
          <p>200 Professionally Designed Canva Templates to Elevate Your Real Estate Social Media</p>
          <div className="price">
            <span className="old-price">$197</span>
            <span>$47</span>
          </div>
          <a href="#buy" className="cta-button">Get Instant Access Now</a>
          <p style={{ marginTop: '20px', fontSize: '0.9rem' }}>✓ Instant Download • ✓ Easy to Edit • ✓ 200 Templates</p>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>Everything You Need to Dominate Instagram</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>200 Unique Templates</h3>
              <p>Every template you need for posts, stories, reels, and carousels. Never run out of content ideas again.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✏️</div>
              <h3>Easy to Edit in Canva</h3>
              <p>No design skills required. Simply click, edit text and images, and download. Takes less than 5 minutes.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>Professional Design</h3>
              <p>Modern, eye-catching designs created specifically for real estate professionals who want to stand out.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Instant Access</h3>
              <p>Download immediately after purchase. Start creating stunning content within minutes.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Save Time & Money</h3>
              <p>Stop paying designers hundreds per post. This bundle costs less than hiring a designer for 2 posts.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔄</div>
              <h3>Unlimited Usage</h3>
              <p>Use the templates as many times as you want. Perfect for teams and multiple properties.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Preview Section */}
      <section className="preview">
        <div className="container">
          <h2>What's Included in Your Bundle</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '20px', color: '#666' }}>200 templates across multiple categories:</p>
          <div className="preview-grid">
            <div className="preview-item">Property Listings</div>
            <div className="preview-item">Open House Announcements</div>
            <div className="preview-item">Market Updates</div>
            <div className="preview-item">Real Estate Tips</div>
            <div className="preview-item">Client Testimonials</div>
            <div className="preview-item">Just Sold Posts</div>
            <div className="preview-item">Agent Branding</div>
            <div className="preview-item">Quote Graphics</div>
            <div className="preview-item">Story Templates</div>
            <div className="preview-item">Carousel Posts</div>
            <div className="preview-item">Price Reduction Alerts</div>
            <div className="preview-item">Seasonal Content</div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits">
        <div className="container">
          <h2>Why Real Estate Agents Love This Bundle</h2>
          <div className="benefits-list">
            <div className="benefit-item">
              <span className="check-icon">✓</span>
              <span>Post consistently without spending hours on design</span>
            </div>
            <div className="benefit-item">
              <span className="check-icon">✓</span>
              <span>Maintain a professional, cohesive brand across all posts</span>
            </div>
            <div className="benefit-item">
              <span className="check-icon">✓</span>
              <span>Attract more clients with eye-catching visuals</span>
            </div>
            <div className="benefit-item">
              <span className="check-icon">✓</span>
              <span>Stay ahead of competitors with fresh content daily</span>
            </div>
            <div className="benefit-item">
              <span className="check-icon">✓</span>
              <span>Customize every element to match your brand colors and style</span>
            </div>
            <div className="benefit-item">
              <span className="check-icon">✓</span>
              <span>Perfect for solo agents, teams, and brokerages</span>
            </div>
            <div className="benefit-item">
              <span className="check-icon">✓</span>
              <span>One-time payment, lifetime access - no subscriptions</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="buy" className="cta-section">
        <div className="container">
          <h2>Ready to Transform Your Instagram?</h2>
          <p>Join hundreds of real estate professionals who are already crushing it on Instagram</p>
          <div className="price">
            <span className="old-price">$197</span>
            <span>$47</span>
          </div>
          <a href="#buy" className="cta-button">Get Your Bundle Now</a>

          <div className="guarantee">
            <h3>💯 30-Day Money-Back Guarantee</h3>
            <p style={{ color: '#666', lineHeight: '1.8' }}>
              We're confident you'll love these templates. If you're not completely satisfied within 30 days,
              we'll refund every penny. No questions asked.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <p>&copy; 2024 Real Estate Instagram Bundle. All rights reserved.</p>
          <p style={{ marginTop: '10px', fontSize: '0.9rem' }}>Transform your social media presence today</p>
        </div>
      </footer>
    </main>
  )
}
