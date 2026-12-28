// إعدادات Firebase الخاصة بمشروع west-virginia-foundation
export const firebaseConfig = {
  apiKey: "AIzaSyBrz3VQdkGmgWH_2polktGGFpVvdNTPm58",
  authDomain: "west-virginia-foundation.firebaseapp.com",
  projectId: "west-virginia-foundation",
  storageBucket: "west-virginia-foundation.firebasestorage.app",
  messagingSenderId: "838284601367",
  appId: "1:838284601367:web:5dd5d5f0ceac142a83d452",
  measurementId: "G-F1MTCNSKWK"
};
```[cite: 6]

---

### 4. `css/style.css`
```css
:root {
  --navy-dark: #00142B;
  --navy: #001C3D;
  --navy-light: #07274D;
  --gold: #B88A3B;
  --gold-light: #C99D4E;
  --white: #FFFFFF;
  --text-muted: #C2D0E0;
  --border: rgba(184, 138, 59, 0.25);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Cairo', sans-serif;
  background-color: var(--navy-dark);
  color: var(--white);
  line-height: 1.7;
  direction: rtl;
}

.container {
  width: 92%;
  max-width: 1200px;
  margin: 0 auto;
}

a {
  text-decoration: none;
  color: inherit;
}

/* Navbar */
.navbar {
  background: rgba(0, 20, 43, 0.96);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(8px);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  gap: 16px;
}

.logo img {
  height: 42px;
  display: block;
}

.nav-links {
  display: flex;
  gap: 20px;
}

.nav-links a {
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--text-muted);
  transition: color 0.2s;
}

.nav-links a:hover,
.nav-links a.active {
  color: var(--gold-light);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.search-box input {
  background: var(--navy-light);
  border: 1px solid var(--border);
  color: var(--white);
  padding: 7px 14px;
  border-radius: 8px;
  font-family: inherit;
  width: 200px;
  outline: none;
}

.search-box input::placeholder {
  color: var(--text-muted);
}

/* Buttons */
.btn-gold {
  background: linear-gradient(135deg, var(--gold), var(--gold-light));
  color: var(--navy-dark);
  border: none;
  padding: 8px 18px;
  border-radius: 8px;
  font-family: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.2s, opacity 0.2s;
}

.btn-gold:hover {
  transform: translateY(-2px);
  opacity: 0.92;
}

.btn-outline {
  background: transparent;
  color: var(--white);
  border: 1px solid var(--gold);
  padding: 8px 18px;
  border-radius: 8px;
  font-family: inherit;
  font-weight: 600;
  cursor: pointer;
}

.btn-lg { padding: 12px 28px; font-size: 1rem; }
.btn-sm { padding: 5px 12px; font-size: 0.85rem; }
.btn-block { width: 100%; margin-top: 10px; }

.mobile-toggle {
  display: none;
  background: none;
  border: 1px solid var(--border);
  color: var(--white);
  font-size: 1.4rem;
  padding: 4px 10px;
  border-radius: 6px;
  cursor: pointer;
}

/* Hero */
.hero {
  background: linear-gradient(135deg, var(--navy-dark) 0%, var(--navy) 60%, var(--navy-light) 100%);
  padding: 70px 0;
  border-bottom: 1px solid var(--border);
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 40px;
  align-items: center;
}

.badge {
  display: inline-block;
  background: rgba(184, 138, 59, 0.15);
  color: var(--gold-light);
  border: 1px solid var(--border);
  padding: 4px 14px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 16px;
}

.hero h1 {
  font-size: 2.6rem;
  line-height: 1.3;
  margin-bottom: 16px;
}

.hero h1 span {
  color: var(--gold-light);
}

.hero p {
  color: var(--text-muted);
  font-size: 1.1rem;
  margin-bottom: 24px;
}

.hero-btns {
  display: flex;
  gap: 12px;
  margin-bottom: 32px;
}

.hero-stats {
  display: flex;
  gap: 32px;
}

.hero-stats strong {
  display: block;
  font-size: 1.5rem;
  color: var(--gold-light);
}

.hero-stats span {
  font-size: 0.85rem;
  color: var(--text-muted);
}

.hero-card-mock {
  background: var(--navy);
  border: 1px solid var(--gold);
  border-radius: 16px;
  padding: 28px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
}

.mock-tag {
  color: var(--gold-light);
  font-weight: 700;
  font-size: 0.85rem;
  margin-bottom: 10px;
}

/* Sections */
.section { padding: 64px 0; }
.bg-alt { background: var(--navy); }

.section-header {
  margin-bottom: 32px;
}

.section-header h2 {
  font-size: 1.9rem;
  margin-bottom: 6px;
}

.section-header p {
  color: var(--text-muted);
}

.flex-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 16px;
}

/* Categories */
.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 18px;
}

.cat-card {
  background: var(--navy);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 26px;
  text-align: center;
  font-weight: 700;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.2s;
}

.cat-card:hover {
  border-color: var(--gold-light);
  background: var(--navy-light);
  transform: translateY(-4px);
}

/* Filter Tabs */
.filter-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.tab {
  background: var(--navy-light);
  color: var(--text-muted);
  border: 1px solid var(--border);
  padding: 6px 14px;
  border-radius: 20px;
  font-family: inherit;
  cursor: pointer;
}

.tab.active {
  background: var(--gold);
  color: var(--navy-dark);
  font-weight: 700;
}

/* Grids */
.courses-grid,
.programs-grid,
.instructors-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: 22px;
}

.card {
  background: var(--navy-dark);
  border: 1px solid var(--border);
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s, border-color 0.2s;
}

.card:hover {
  transform: translateY(-4px);
  border-color: var(--gold);
}

.card-thumb {
  height: 150px;
  background: linear-gradient(135deg, var(--navy-light), #0B3A6E);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--gold-light);
  font-weight: 800;
  font-size: 1.1rem;
  padding: 16px;
  text-align: center;
  border-bottom: 1px solid var(--border);
}

.card-body {
  padding: 18px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.card-cat {
  color: var(--gold-light);
  font-size: 0.8rem;
  font-weight: 700;
  margin-bottom: 6px;
}

.card-title {
  font-size: 1.05rem;
  margin-bottom: 8px;
}

.card-meta {
  color: var(--text-muted);
  font-size: 0.85rem;
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

/* Business Banner */
.business-banner {
  background: linear-gradient(90deg, var(--navy-light), var(--navy-dark));
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.business-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

/* Footer */
.footer {
  background: #000E1F;
  padding: 48px 0 24px;
  border-top: 1px solid var(--border);
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr;
  gap: 32px;
  margin-bottom: 32px;
}

.footer-logo {
  height: 40px;
  margin-bottom: 12px;
}

.footer h4 {
  color: var(--gold-light);
  margin-bottom: 12px;
}

.footer ul {
  list-style: none;
}

.footer ul li {
  color: var(--text-muted);
  margin-bottom: 6px;
  font-size: 0.9rem;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding-top: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--text-muted);
  font-size: 0.85rem;
}

/* Admin Lock Button */
.admin-lock-btn {
  background: transparent;
  border: 1px solid rgba(184, 138, 59, 0.35);
  color: var(--gold-light);
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0.65;
  transition: opacity 0.2s, background 0.2s;
}

.admin-lock-btn:hover {
  opacity: 1;
  background: rgba(184, 138, 59, 0.15);
}

/* Modal */
.modal-overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  z-index: 200;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.modal-overlay.open {
  display: flex;
}

.modal-box {
  background: var(--navy);
  border: 1px solid var(--gold);
  border-radius: 16px;
  padding: 28px;
  width: 100%;
  max-width: 440px;
  position: relative;
}

.modal-close {
  position: absolute;
  top: 14px;
  left: 16px;
  background: none;
  border: none;
  color: var(--white);
  font-size: 1.5rem;
  cursor: pointer;
}

.modal-sub {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin-bottom: 18px;
}

.form-group {
  margin-bottom: 14px;
}

.form-group label {
  display: block;
  font-size: 0.9rem;
  margin-bottom: 6px;
}

.form-group input,
.form-group select {
  width: 100%;
  padding: 9px 12px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--navy-dark);
  color: var(--white);
  font-family: inherit;
}

.error-msg {
  color: #ff6b6b;
  font-size: 0.85rem;
  min-height: 20px;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

/* Responsive */
@media (max-width: 850px) {
  .hero-grid,
  .footer-grid {
    grid-template-columns: 1fr;
  }

  .nav-links,
  .search-box {
    display: none;
  }

  .nav-links.open {
    display: flex;
    flex-direction: column;
    position: absolute;
    top: 66px;
    right: 0;
    left: 0;
    background: var(--navy-dark);
    padding: 16px;
    border-bottom: 1px solid var(--border);
  }

  .mobile-toggle {
    display: block;
  }
}