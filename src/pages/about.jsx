import "./about.css";

const team = [
  { name: "Haseeb Ahmed", role: "Founder & Developer", emoji: "👨‍💻" },
  { name: "Sara Khan", role: "UI/UX Designer", emoji: "🎨" },
  { name: "Ali Hassan", role: "Backend Engineer", emoji: "⚙️" },
];

function About() {
  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <h1>About <span>ShopEase</span></h1>
        <p>Your one-stop destination for premium laptops. We bring the best brands to your doorstep.</p>
      </section>

      {/* Story */}
      <section className="about-story">
        <div className="story-text">
          <h2>Our Story</h2>
          <p>
            ShopEase was founded with a simple mission — make buying laptops easy, transparent, and affordable.
            We got tired of confusing specs, hidden charges, and unreliable sellers. So we built a platform
            that puts the customer first.
          </p>
          <p>
            From students looking for their first laptop to professionals needing a powerhouse machine, we have
            the right laptop for everyone — with honest reviews, competitive prices, and hassle-free delivery.
          </p>
        </div>
        <div className="story-stats">
          <div className="stat-card"><h3>500+</h3><p>Products Listed</p></div>
          <div className="stat-card"><h3>10,000+</h3><p>Happy Customers</p></div>
          <div className="stat-card"><h3>4</h3><p>Top Brands</p></div>
          <div className="stat-card"><h3>99%</h3><p>Satisfaction Rate</p></div>
        </div>
      </section>

      {/* Values */}
      <section className="about-values">
        <h2>What We Stand For</h2>
        <div className="values-grid">
          <div className="value-card"><span>💎</span><h4>Quality First</h4><p>Only genuine, warranty-backed products from verified brands.</p></div>
          <div className="value-card"><span>🤝</span><h4>Transparency</h4><p>No hidden fees. What you see is what you pay.</p></div>
          <div className="value-card"><span>⚡</span><h4>Speed</h4><p>Fast delivery. Most orders shipped within 24 hours.</p></div>
          <div className="value-card"><span>💬</span><h4>Support</h4><p>Dedicated support team available 7 days a week.</p></div>
        </div>
      </section>

      {/* Team */}
      <section className="about-team">
        <h2>Meet the Team</h2>
        <div className="team-grid">
          {team.map((m) => (
            <div key={m.name} className="team-card">
              <div className="team-avatar">{m.emoji}</div>
              <h4>{m.name}</h4>
              <p>{m.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
