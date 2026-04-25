import OliveLogo from './oliveLogo';
import { useState } from "react";

const solutionsItems = [
  { icon: '🫙', title: 'Allergy Scanning', desc: 'Scan groceries and even bottled water to reveal hidden ingredients' },
  { icon: '🥛', title: 'Dairy and Lactose Scanning', desc: 'Detect common dairy-derived ingredients like casein, whey, lactose, and more' },
  { icon: '🌽', title: 'Gluten Free Scanning', desc: 'Wheat, barley, rye, or their derivatives, the scanner flags any gluten-containing ingredients' },
  { icon: '📋', title: 'Ingredient Checking', desc: 'Decode complex ingredient labels in seconds, with easy-to-understand alerts.' },
];

const blogItems = [
  { emoji: '🌾', bg: 'linear-gradient(160deg,#7aba5a,#3a7a2a)', title: 'Modern-Day Miracle in Salinas, California', desc: "One author's journey from faith-based organic advocacy to witnessing a…" },
  { emoji: '🥚', bg: 'linear-gradient(160deg,#d4a574,#a07040)', title: "We Bought Eggs From Every Store… What We Discovered About 'Pasture-Free,' 'Free-Range,' and 'Cage-Free' Will SHOCK You!", desc: 'Not all eggs are created equal. We decoded the confusing labels on egg…' },
];

const foodItems = [
  { emoji: '🥣', label: 'Breakfast Cereals' },
  { emoji: '🍶', label: 'Sauces And Condiments' },
  { emoji: '🧂', label: 'Snacks Salty' },
  { emoji: '🍫', label: 'Snacks Sweet' },
  { emoji: '🍦', label: 'Ice Cream And Frozen Dairy' },
  { emoji: '🍼', label: 'Baby And Infant Food' },
];

export default function Navbar() {

  const [open, setOpen] = useState(false);

  return (
    <nav className="nav">

      {/* LOGO */}
      <a href="#" className="logo">
        <OliveLogo />
        <span className="logoText">live</span>
      </a>

      {/* NAV LINKS */}
      <div className="second-part">

        {/* Solutions */}
        <div className="nav-item">
          <a href="#">Solutions <span className="chevron">▾</span></a>
          <div className="dropdown dropdown--solutions">
            <div className="solutions-grid">
              <div className="solutions-col">
                {solutionsItems.slice(0, 2).map((item) => (
                  <div className="sol-item" key={item.title}>
                    <span className="sol-icon">{item.icon}</span>
                    <div>
                      <div className="sol-title">{item.title}</div>
                      <div className="sol-desc">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="solutions-col">
                {solutionsItems.slice(2).map((item) => (
                  <div className="sol-item" key={item.title}>
                    <span className="sol-icon">{item.icon}</span>
                    <div>
                      <div className="sol-title">{item.title}</div>
                      <div className="sol-desc">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="sol-img-card">
                <div className="sol-img-placeholder">🌾</div>
                <div className="sol-img-label">Modern-Day Miracle in Salinas, California →</div>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="nav-item">
          <a href="#">Features</a>
        </div>

        {/* Pricing */}
        <div className="nav-item">
          <a href="#">Pricing</a>
        </div>

        {/* Blog */}
        <div className="nav-item">
          <a href="#">Blog <span className="chevron">▾</span></a>
          <div className="dropdown dropdown--blog">
            <div className="blog-grid">
              {blogItems.map((item) => (
                <div className="blog-card" key={item.title}>
                  <div className="blog-thumb" style={{ background: item.bg }}>{item.emoji}</div>
                  <div>
                    <div className="blog-title">{item.title}</div>
                    <div className="blog-desc">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Restaurants */}
        <div className="nav-item">
          <a href="#">Restaurants</a>
        </div>

        {/* Food */}
        <div className="nav-item">
          <a href="#">Food <span className="chevron">▾</span></a>
          <div className="dropdown dropdown--food">
            <div className="food-grid">
              {foodItems.map((item) => (
                <div className="food-item" key={item.label}>
                  <div className="food-emoji">{item.emoji}</div>
                  <div className="food-label">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* RIGHT */}
      <div className="third-part">
        <a href="#">Sign in</a>
        <button>Get Olive →</button>
      </div>

      <div className="menuButton" onClick={() => setOpen(!open)}>
        <span></span>
        <span></span>
        <span></span>
        {open && (
          <div className="mobile-menu">
            <a href="#">Solutions</a>
            <a href="#">Features</a>
            <a href="#">Pricing</a>
            <a href="#">Blog</a>
            <a href="#">Restaurants</a>
            <a href="#">Food</a>
          </div>
        )}
      </div>

      


    </nav>
  );
}