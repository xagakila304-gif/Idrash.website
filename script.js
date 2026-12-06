
/* IDRASH - Digital Magazine */

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: Arial, "Noto Sans Bengali", sans-serif;
  background: #f5f3ee;
  color: #252525;
  line-height: 1.7;
}

/* HEADER */

.header {
  background: #171b24;
  color: white;
}

.topbar {
  display: flex;
  justify-content: space-between;
  padding: 10px 6%;
  font-size: 11px;
  color: #c9c5bc;
  border-bottom: 1px solid #353944;
}

.brand {
  text-align: center;
  padding: 28px 10px;
}

.brand h1 {
  font-size: 46px;
  color: #e8c98c;
  letter-spacing: 3px;
}

.brand p {
  font-size: 13px;
  color: #eee;
}

.brand-tagline {
  display: inline-block;
  margin-top: 7px;
  color: #b9a47d;
  font-size: 10px;
  letter-spacing: 2px;
  text-transform: uppercase;
}

/* NAVBAR */

.navbar {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  border-top: 1px solid #393d46;
  gap: 0;
}

.navbar a {
  color: white;
  text-decoration: none;
  padding: 13px 15px;
  font-size: 13px;
  transition: 0.3s;
}

.navbar a:hover {
  background: #c6a66c;
  color: #171b24;
}

/* BUTTON */

button {
  background: #c6a66c;
  color: #171b24;
  border: none;
  border-radius: 3px;
  padding: 10px 17px;
  cursor: pointer;
  font-size: 13px;
  font-weight: bold;
  transition: 0.3s;
}

button:hover {
  background: #e8c98c;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* MAIN */

.container {
  width: 90%;
  max-width: 1150px;
  margin: 25px auto;
}

/* BREAKING NEWS */

.breaking-section,
.breaking {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  background: white;
  border-left: 4px solid #c6a66c;
  padding: 13px;
  margin-bottom: 25px;
  font-size: 13px;
}

.breaking-section h2,
.breaking strong {
  color: #9b773b;
  font-size: 13px;
}

/* INTRO / HERO */

.intro,
.hero {
  min-height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  background: #171b24;
  border-radius: 5px;
  padding: 40px 25px;
  color: white;
}

.intro h2 {
  color: #e8c98c;
  font-size: 38px;
  margin-bottom: 12px;
}

.intro p {
  max-width: 650px;
  color: #ddd;
  font-size: 14px;
}

/* SECTION */

.section {
  margin: 55px 0;
}

.section-title {
  display: flex;
  align-items: end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 15px;
  border-bottom: 1px solid #d7d2c8;
  padding-bottom: 13px;
  margin-bottom: 23px;
}

.section-title h2 {
  font-size: 25px;
  color: #252525;
}

.small-heading {
  color: #a58248;
  font-size: 10px;
  letter-spacing: 2px;
  font-weight: bold;
}

.english-title {
  font-size: 12px;
  color: #888;
}

/* CATEGORY */

.category-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.category-list a {
  display: inline-block;
  background: #171b24;
  color: #e8c98c;
  text-decoration: none;
  padding: 11px 22px;
  border-radius: 3px;
  font-size: 14px;
  transition: 0.3s;
}

.category-list a:hover {
  background: #c6a66c;
  color: #171b24;
}

/* ARTICLE CARDS */

.articles-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;
}

.article-card {
  background: white;
  border: 1px solid #e8e4db;
  padding: 22px;
  transition: 0.3s;
  overflow-wrap: anywhere;
}

.article-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px #00000012;
}

.article-card h3 {
  font-size: 21px;
  line-height: 1.5;
  margin: 8px 0;
  color: #171b24;
}

.article-category {
  color: #a58248;
  font-size: 12px;
  font-weight: bold;
}

.article-date {
  color: #888;
  font-size: 12px;
  margin-bottom: 12px;
}

.article-body {
  color: #555;
  font-size: 14px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  margin: 12px 0;
}

.article-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 15px;
}

.article-actions .delete-btn {
  background: #a83c3c;
  color: white;
}

/* SEARCH AND FORM */

input,
select,
textarea {
  width: 100%;
  padding: 12px;
  margin: 8px 0;
  border: 1px solid #d7d2c8;
  border-radius: 3px;
  background: white;
  color: #252525;
  font: inherit;
}

.section-title input {
  max-width: 280px;
}

textarea {
  min-height: 180px;
  resize: vertical;
}

/* ADMIN PANEL */

.admin-panel {
  background: white;
  border: 1px solid #e8e4db;
  padding: 25px;
  margin: 30px 0;
}

.admin-panel h2,
.admin-panel h3 {
  color: #171b24;
  margin-bottom: 15px;
}

#statusMessage {
  margin-top: 12px;
  font-size: 13px;
  overflow-wrap: anywhere;
}

/* GALLERY */

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.gallery-grid img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
  border: 1px solid #e8e4db;
}

.gallery-item {
  background: white;
  padding: 10px;
  border: 1px solid #e8e4db;
}

.gallery-item p {
  font-size: 13px;
  padding: 8px 3px;
}

/* MULTIMEDIA */

.multimedia-section {
  margin: 55px 0;
}

.video-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;
}

.video-item {
  background: white;
  padding: 15px;
  border: 1px solid #e8e4db;
}

.video-item video,
.video-item iframe {
  width: 100%;
  aspect-ratio: 16 / 9;
  border: none;
  display: block;
  background: #171b24;
}

.video-item h3 {
  font-size: 17px;
  margin-top: 10px;
}

.media-placeholder {
  background: white;
  padding: 45px 20px;
  text-align: center;
  border: 1px solid #e5e0d6;
}

.media-placeholder h3 {
  margin-bottom: 8px;
}

.media-placeholder p {
  font-size: 13px;
  color: #777;
}

/* ABOUT */

.about-section {
  background: #171b24;
  color: white;
  text-align: center;
  padding: 45px 25px;
  margin: 55px 0;
}

.about-section h2 {
  color: #e8c98c;
  font-size: 27px;
  margin: 10px 0;
}

.about-section p {
  max-width: 650px;
  margin: auto;
  color: #ddd;
  font-size: 14px;
}

/* FOOTER */

.footer {
  background: #171b24;
  color: white;
  text-align: center;
  padding: 35px 15px;
}

.footer h2 {
  color: #e8c98c;
  font-size: 30px;
}

.footer p {
  font-size: 12px;
  color: #ccc;
  margin-top: 8px;
}

.footer-line {
  width: 60px;
  height: 2px;
  background: #c6a66c;
  margin: 20px auto;
}

.footer .credit {
  color: #e8c98c;
  font-weight: bold;
  letter-spacing: 1px;
}

/* HIDDEN */

[hidden] {
  display: none !important;
}

/* MOBILE RESPONSIVE */

@media (max-width: 700px) {
  .topbar {
    font-size: 9px;
    padding: 8px 12px;
  }

  .brand {
    padding: 20px 10px;
  }

  .brand h1 {
    font-size: 38px;
  }

  .navbar a {
    padding: 10px 9px;
    font-size: 11px;
  }

  .container {
    width: 93%;
  }

  .intro,
  .hero {
    min-height: 260px;
    padding: 25px 18px;
  }

  .intro h2 {
    font-size: 30px;
  }

  .articles-grid,
  .video-grid {
    grid-template-columns: 1fr;
  }

  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .section-title h2 {
    font-size: 21px;
  }

  .section-title input {
    max-width: 100%;
  }

  .about-section {
    padding: 35px 18px;
  }
}

@media (max-width: 380px) {
  .gallery-grid {
    grid-template-columns: 1fr;
  }
}
