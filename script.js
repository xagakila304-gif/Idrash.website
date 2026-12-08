
// ======================================
// IDRASH - Complete Website JavaScript
// Articles + Gallery + Videos + Admin
// ======================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// ======================================
// FIREBASE CONFIGURATION
// ======================================

const firebaseConfig = {
  apiKey: "AIzaSyBYTjsgmyTdR2B6NnteT58MP6ypVtfvf9uM",
  authDomain: "idrash.firebaseapp.com",
  databaseURL: "https://idrash-default-rtdb.firebaseio.com",
  projectId: "idrash",
  storageBucket: "idrash.firebasestorage.app",
  messagingSenderId: "692133535826",
  appId: "1:692133535826:web:95b8afd82a6817c9c6bf8b",
  measurementId: "G-HZEJRZMSVF"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const ADMIN_UID = "ZCBAHKhlryTd7y6h2LKGnNRihFG3";

// ======================================
// HTML ELEMENTS
// ======================================

const $ = (id) => document.getElementById(id);

const adminToggle = $("adminToggle");
const adminPanel = $("adminPanel");

const loginForm = $("loginForm");
const loginEmail = $("loginEmail");
const loginPassword = $("loginPassword");
const logoutBtn = $("logoutBtn");

const editorArea = $("editorArea");
const statusMessage = $("statusMessage");

const articleForm = $("articleForm");
const articleId = $("articleId");
const articleTitle = $("articleTitle");
const articleCategory = $("articleCategory");
const articleBody = $("articleBody");
const publishBtn = $("publishBtn");
const cancelEditBtn = $("cancelEditBtn");

const galleryForm = $("galleryForm");
const galleryId = $("galleryId");
const galleryTitle = $("galleryTitle");
const galleryImageUrl = $("galleryImageUrl");
const gallerySubmitBtn = $("gallerySubmitBtn");
const galleryCancelBtn = $("galleryCancelBtn");

const videoForm = $("videoForm");
const videoId = $("videoId");
const videoTitle = $("videoTitle");
const videoUrl = $("videoUrl");
const videoSubmitBtn = $("videoSubmitBtn");
const videoCancelBtn = $("videoCancelBtn");

const articlesGrid = $("articlesGrid");
const galleryGrid = $("galleryGrid");
const videoGrid = $("videoGrid");
const searchInput = $("searchInput");

let isAdmin = false;

// ======================================
// COMMON FUNCTIONS
// ======================================

// Hidden attribute and CSS both handled
function setHidden(element, hidden) {
  if (!element) return;

  element.hidden = hidden;
  element.style.display = hidden ? "none" : "";
}

// Status message
function showStatus(message, error = false) {
  if (!statusMessage) return;

  statusMessage.textContent = message;
  statusMessage.style.color = error ? "#ff7777" : "#e8c98c";
}

// Copyright
const copyright = document.querySelector(".copyright");

if (copyright) {
  copyright.textContent =
    "© " + new Date().getFullYear() +
    " IDRASH. All Rights Reserved.";
}

// URL validation
function safeHttpsUrl(value) {
  try {
    const url = new URL(value.trim());

    if (url.protocol !== "https:") return null;

    return url.href;
  } catch {
    return null;
  }
}

// YouTube URL converter
function getYouTubeEmbedUrl(value) {
  try {
    const url = new URL(value.trim());
    const host = url.hostname.replace(/^www\./, "");

    let videoId = "";

    if (host === "youtu.be") {
      videoId = url.pathname.split("/").filter(Boolean)[0] || "";
    } else if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      if (url.pathname === "/watch") {
        videoId = url.searchParams.get("v") || "";
      } else {
        const parts = url.pathname.split("/").filter(Boolean);

        if (["embed", "shorts", "live"].includes(parts[0])) {
          videoId = parts[1] || "";
        }
      }
    } else {
      return null;
    }

    if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      return null;
    }

    return "https://www.youtube-nocookie.com/embed/" + videoId;

  } catch {
    return null;
  }
}

// Friendly login errors
function getLoginErrorMessage(error) {
  const code = error?.code || "";

  const messages = {
    "auth/invalid-credential":
      "ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।",

    "auth/user-not-found":
      "এই ইমেইলে কোনো অ্যাকাউন্ট পাওয়া যায়নি।",

    "auth/wrong-password":
      "পাসওয়ার্ড সঠিক নয়।",

    "auth/invalid-email":
      "সঠিক ইমেইল ঠিকানা দাও।",

    "auth/too-many-requests":
      "অনেকবার চেষ্টা করা হয়েছে। কিছুক্ষণ পরে চেষ্টা করো।",

    "auth/network-request-failed":
      "ইন্টারনেট সংযোগ পরীক্ষা করো।",

    "auth/operation-not-allowed":
      "Firebase Email/Password Login চালু নেই।"
  };

  return messages[code] ||
    "Login ব্যর্থ হয়েছে। আবার চেষ্টা করো।";
}

// ======================================
// ADMIN PANEL TOGGLE
// ======================================

if (adminToggle && adminPanel) {
  adminToggle.addEventListener("click", () => {
    const shouldOpen = adminPanel.hidden;

    setHidden(adminPanel, !shouldOpen);

    if (shouldOpen) {
      adminPanel.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
}

// ======================================
// ADMIN LOGIN
// ======================================

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!loginEmail || !loginPassword) return;

    const submitButton =
      loginForm.querySelector('button[type="submit"]');

    try {
      if (submitButton) submitButton.disabled = true;

      showStatus("Login হচ্ছে...");

      const result = await signInWithEmailAndPassword(
        auth,
        loginEmail.value.trim(),
        loginPassword.value
      );

      if (result.user.uid !== ADMIN_UID) {
        await signOut(auth);

        showStatus("এই অ্যাকাউন্ট Admin নয়!", true);
        return;
      }

      loginForm.reset();

      showStatus("Admin Login সফল হয়েছে!");

    } catch (error) {
      console.error("Login Error:", error);
      showStatus(getLoginErrorMessage(error), true);

    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
}

// ======================================
// ADMIN LOGOUT
// ======================================

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      await signOut(auth);
      showStatus("Logout সফল হয়েছে!");

    } catch (error) {
      console.error("Logout Error:", error);
      showStatus("Logout করা যায়নি।", true);
    }
  });
}

// ======================================
// AUTHENTICATION STATE
// ======================================

onAuthStateChanged(
  auth,

  (user) => {
    isAdmin = !!user && user.uid === ADMIN_UID;

    // Update UI immediately
    setHidden(loginForm, isAdmin);
    setHidden(logoutBtn, !isAdmin);
    setHidden(editorArea, !isAdmin);

    if (adminToggle) {
      adminToggle.textContent = isAdmin
        ? "Admin Panel"
        : "Admin Login";
    }

    // Reject non-admin accounts
    if (user && !isAdmin) {
      showStatus("এই অ্যাকাউন্ট Admin নয়!", true);

      signOut(auth).catch((error) => {
        console.error("Sign out Error:", error);
      });

      return;
    }

    // Load public content without blocking the UI
    loadArticles();
    loadGallery();
    loadVideos();
  },

  (error) => {
    console.error("Authentication State Error:", error);
    showStatus("Authentication সমস্যা হয়েছে। পেজ Refresh করো।", true);
  }
);

// ======================================
// ARTICLES
// ======================================

async function loadArticles() {
  if (!articlesGrid) return;

  articlesGrid.innerHTML = "<p>লেখা লোড হচ্ছে...</p>";

  try {
    const q = query(
      collection(db, "articles"),
      orderBy("createdAt", "desc")
    );

    const snapshot = await getDocs(q);

    articlesGrid.innerHTML = "";

    if (snapshot.empty) {
      articlesGrid.innerHTML =
        "<p>এখনো কোনো লেখা প্রকাশিত হয়নি।</p>";
      return;
    }

    snapshot.forEach((item) => {
      const data = item.data();

      const card = document.createElement("article");
      card.className = "article-card";

      const title = document.createElement("h3");
      title.textContent = data.title || "শিরোনাম নেই";

      const category = document.createElement("p");
      category.className = "article-category";
      category.textContent = data.category || "সাধারণ";

      const body = document.createElement("p");
      body.className = "article-body";
      body.textContent = data.body || "";

      setHidden(body, true);

      const readBtn = document.createElement("button");
      readBtn.type = "button";
      readBtn.textContent = "বিস্তারিত পড়ুন";

      readBtn.addEventListener("click", () => {
        const shouldOpen = body.hidden;

        setHidden(body, !shouldOpen);

        readBtn.textContent = shouldOpen
          ? "লেখা বন্ধ করুন"
          : "বিস্তারিত পড়ুন";
      });

      card.append(title, category, body, readBtn);

      if (isAdmin) {
        const actions = document.createElement("div");
        actions.className = "article-actions";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.textContent = "সম্পাদনা";

        editBtn.addEventListener("click", () => {
          articleId.value = item.id;
          articleTitle.value = data.title || "";
          articleCategory.value = data.category || "সাধারণ";
          articleBody.value = data.body || "";

          publishBtn.textContent = "পরিবর্তন সংরক্ষণ";
          setHidden(cancelEditBtn, false);

          editorArea?.scrollIntoView({ behavior: "smooth" });
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "মুছে ফেলুন";

        deleteBtn.addEventListener("click", async () => {
          if (!isAdmin) return;

          if (!confirm("এই লেখাটি মুছে ফেলতে চাও?")) return;

          try {
            await deleteDoc(doc(db, "articles", item.id));
            showStatus("লেখা মুছে ফেলা হয়েছে!");
            await loadArticles();

          } catch (error) {
            console.error(error);
            showStatus("লেখা মুছতে সমস্যা হয়েছে।", true);
          }
        });

        actions.append(editBtn, deleteBtn);
        card.appendChild(actions);
      }

      articlesGrid.appendChild(card);
    });

    applySearch();

  } catch (error) {
    console.error("Articles Load Error:", error);

    articlesGrid.innerHTML =
      "<p>লেখা লোড করা যায়নি। পরে আবার চেষ্টা করো।</p>";
  }
}

// ======================================
// PUBLISH / UPDATE ARTICLE
// ======================================

if (articleForm) {
  articleForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!isAdmin) {
      showStatus("প্রথমে Admin Login করো।", true);
      return;
    }

    const title = articleTitle.value.trim();
    const category = articleCategory.value;
    const body = articleBody.value.trim();

    if (!title || !body) {
      showStatus("শিরোনাম ও লেখা পূরণ করো।", true);
      return;
    }

    try {
      publishBtn.disabled = true;
      showStatus("লেখা সংরক্ষণ হচ্ছে...");

      const data = {
        title,
        category,
        body,
        updatedAt: serverTimestamp()
      };

      if (articleId.value) {
        await updateDoc(
          doc(db, "articles", articleId.value),
          data
        );

        showStatus("লেখা আপডেট হয়েছে!");

      } else {
        data.createdAt = serverTimestamp();

        await addDoc(collection(db, "articles"), data);

        showStatus("নতুন লেখা প্রকাশ হয়েছে!");
      }

      articleForm.reset();
      articleId.value = "";

      publishBtn.textContent = "প্রকাশ করুন";
      setHidden(cancelEditBtn, true);

      await loadArticles();

    } catch (error) {
      console.error("Article Save Error:", error);
      showStatus("লেখা সংরক্ষণ করা যায়নি।", true);

    } finally {
      publishBtn.disabled = false;
    }
  });
}

// Cancel article edit
if (cancelEditBtn) {
  cancelEditBtn.addEventListener("click", () => {
    articleForm.reset();
    articleId.value = "";

    publishBtn.textContent = "প্রকাশ করুন";
    setHidden(cancelEditBtn, true);

    showStatus("সম্পাদনা বাতিল হয়েছে।");
  });
}

// ======================================
// ARTICLE SEARCH
// ======================================

function applySearch() {
  if (!articlesGrid) return;

  const value = searchInput
    ? searchInput.value.trim().toLowerCase()
    : "";

  articlesGrid.querySelectorAll(".article-card").forEach((card) => {
    card.hidden =
      !card.textContent.toLowerCase().includes(value);
  });
}

if (searchInput) {
  searchInput.addEventListener("input", applySearch);
}

// ======================================
// CATEGORY FILTER
// ======================================

document.querySelectorAll("[data-category]").forEach((link) => {
  link.addEventListener("click", () => {
    const selected = link.dataset.category;

    if (!articlesGrid) return;

    if (searchInput) searchInput.value = "";

    articlesGrid.querySelectorAll(".article-card").forEach((card) => {
      const category = card.querySelector(".article-category");

      card.hidden =
        !category ||
        category.textContent.trim() !== selected;
    });
  });
});

// ======================================
// GALLERY
// ======================================

async function loadGallery() {
  if (!galleryGrid) return;

  galleryGrid.innerHTML = "<p>ছবি লোড হচ্ছে...</p>";

  try {
    const q = query(
      collection(db, "gallery"),
      orderBy("createdAt", "desc")
    );

    const snapshot = await getDocs(q);

    galleryGrid.innerHTML = "";

    if (snapshot.empty) {
      galleryGrid.innerHTML =
        "<p>এখনো কোনো ছবি যোগ করা হয়নি।</p>";
      return;
    }

    snapshot.forEach((item) => {
      const data = item.data();

      const card = document.createElement("div");
      card.className = "gallery-item";

      const image = document.createElement("img");
      image.src = data.imageUrl || "";
      image.alt = data.title || "IDRASH Gallery";
      image.loading = "lazy";

      image.onerror = () => {
        image.alt = "ছবি লোড করা যায়নি";
      };

      const title = document.createElement("h3");
      title.textContent = data.title || "ছবি";

      card.append(image, title);

      if (isAdmin) {
        const actions = document.createElement("div");
        actions.className = "article-actions";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.textContent = "সম্পাদনা";

        editBtn.addEventListener("click", () => {
          galleryId.value = item.id;
          galleryTitle.value = data.title || "";
          galleryImageUrl.value = data.imageUrl || "";

          gallerySubmitBtn.textContent = "পরিবর্তন সংরক্ষণ";
          setHidden(galleryCancelBtn, false);

          editorArea?.scrollIntoView({ behavior: "smooth" });
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "মুছে ফেলুন";

        deleteBtn.addEventListener("click", async () => {
          if (!isAdmin) return;

          if (!confirm("এই ছবিটি মুছে ফেলতে চাও?")) return;

          try {
            await deleteDoc(doc(db, "gallery", item.id));
            showStatus("ছবি মুছে ফেলা হয়েছে!");
            await loadGallery();

          } catch (error) {
            console.error(error);
            showStatus("ছবি মুছতে সমস্যা হয়েছে।", true);
          }
        });

        actions.append(editBtn, deleteBtn);
        card.appendChild(actions);
      }

      galleryGrid.appendChild(card);
    });

  } catch (error) {
    console.error("Gallery Load Error:", error);

    galleryGrid.innerHTML =
      "<p>ছবি লোড করা যায়নি। পরে আবার চেষ্টা করো।</p>";
  }
}

// ======================================
// PUBLISH / UPDATE GALLERY IMAGE
// ======================================

if (galleryForm) {
  galleryForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!isAdmin) {
      showStatus("প্রথমে Admin Login করো।", true);
      return;
    }

    const title = galleryTitle.value.trim();
    const imageUrl = safeHttpsUrl(galleryImageUrl.value);

    if (!title || !imageUrl) {
      showStatus("সঠিক নাম ও HTTPS ছবির লিংক দাও।", true);
      return;
    }

    try {
      gallerySubmitBtn.disabled = true;
      showStatus("ছবি সংরক্ষণ হচ্ছে...");

      const data = {
        title,
        imageUrl,
        updatedAt: serverTimestamp()
      };

      if (galleryId.value) {
        await updateDoc(
          doc(db, "gallery", galleryId.value),
          data
        );

        showStatus("ছবি আপডেট হয়েছে!");

      } else {
        data.createdAt = serverTimestamp();

        await addDoc(collection(db, "gallery"), data);

        showStatus("ছবি গ্যালারিতে প্রকাশ হয়েছে!");
      }

      galleryForm.reset();
      galleryId.value = "";

      gallerySubmitBtn.textContent = "ছবি প্রকাশ করুন";
      setHidden(galleryCancelBtn, true);

      await loadGallery();

    } catch (error) {
      console.error("Gallery Save Error:", error);
      showStatus("ছবি সংরক্ষণ করা যায়নি।", true);

    } finally {
      gallerySubmitBtn.disabled = false;
    }
  });
}

// Cancel gallery edit
if (galleryCancelBtn) {
  galleryCancelBtn.addEventListener("click", () => {
    galleryForm.reset();
    galleryId.value = "";

    gallerySubmitBtn.textContent = "ছবি প্রকাশ করুন";
    setHidden(galleryCancelBtn, true);

    showStatus("ছবি সম্পাদনা বাতিল হয়েছে।");
  });
}

// ======================================
// VIDEOS
// ======================================

async function loadVideos() {
  if (!videoGrid) return;

  videoGrid.innerHTML = "<p>ভিডিও লোড হচ্ছে...</p>";

  try {
    const q = query(
      collection(db, "videos"),
      orderBy("createdAt", "desc")
    );

    const snapshot = await getDocs(q);

    videoGrid.innerHTML = "";

    if (snapshot.empty) {
      videoGrid.innerHTML =
        "<p>এখনো কোনো ভিডিও যোগ করা হয়নি।</p>";
      return;
    }

    snapshot.forEach((item) => {
      const data = item.data();

      const card = document.createElement("div");
      card.className = "video-item";

      const title = document.createElement("h3");
      title.textContent = data.title || "ভিডিও";

      const frame = document.createElement("iframe");
      frame.src =
        data.embedUrl || getYouTubeEmbedUrl(data.videoUrl || "") || "";

      frame.title = data.title || "IDRASH Video";
      frame.loading = "lazy";
      frame.setAttribute("allowfullscreen", "");

      frame.setAttribute(
        "allow",
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      );

      frame.referrerPolicy = "strict-origin-when-cross-origin";

      card.append(title, frame);

      if (isAdmin) {
        const actions = document.createElement("div");
        actions.className = "article-actions";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.textContent = "সম্পাদনা";

        editBtn.addEventListener("click", () => {
          videoId.value = item.id;
          videoTitle.value = data.title || "";
          videoUrl.value = data.videoUrl || "";

          videoSubmitBtn.textContent = "পরিবর্তন সংরক্ষণ";
          setHidden(videoCancelBtn, false);

          editorArea?.scrollIntoView({ behavior: "smooth" });
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "মুছে ফেলুন";

        deleteBtn.addEventListener("click", async () => {
          if (!isAdmin) return;

          if (!confirm("এই ভিডিওটি মুছে ফেলতে চাও?")) return;

          try {
            await deleteDoc(doc(db, "videos", item.id));
            showStatus("ভিডিও মুছে ফেলা হয়েছে!");
            await loadVideos();

          } catch (error) {
            console.error(error);
            showStatus("ভিডিও মুছতে সমস্যা হয়েছে।", true);
          }
        });

        actions.append(editBtn, deleteBtn);
        card.appendChild(actions);
      }

      videoGrid.appendChild(card);
    });

  } catch (error) {
    console.error("Videos Load Error:", error);

    videoGrid.innerHTML =
      "<p>ভিডিও লোড করা যায়নি। পরে আবার চেষ্টা করো।</p>";
  }
}

// ======================================
// PUBLISH / UPDATE VIDEO
// ======================================

if (videoForm) {
  videoForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!isAdmin) {
      showStatus("প্রথমে Admin Login করো।", true);
      return;
    }

    const title = videoTitle.value.trim();
    const originalUrl = safeHttpsUrl(videoUrl.value);
    const embedUrl = getYouTubeEmbedUrl(videoUrl.value);

    if (!title || !originalUrl || !embedUrl) {
      showStatus("সঠিক YouTube ভিডিও লিংক দাও।", true);
      return;
    }

    try {
      videoSubmitBtn.disabled = true;
      showStatus("ভিডিও সংরক্ষণ হচ্ছে...");

      const data = {
        title,
        videoUrl: originalUrl,
        embedUrl,
        updatedAt: serverTimestamp()
      };

      if (videoId.value) {
        await updateDoc(
          doc(db, "videos", videoId.value),
          data
        );

        showStatus("ভিডিও আপডেট হয়েছে!");

      } else {
        data.createdAt = serverTimestamp();

        await addDoc(collection(db, "videos"), data);

        showStatus("ভিডিও প্রকাশ হয়েছে!");
      }

      videoForm.reset();
      videoId.value = "";

      videoSubmitBtn.textContent = "ভিডিও প্রকাশ করুন";
      setHidden(videoCancelBtn, true);

      await loadVideos();

    } catch (error) {
      console.error("Video Save Error:", error);
      showStatus("ভিডিও সংরক্ষণ করা যায়নি।", true);

    } finally {
      videoSubmitBtn.disabled = false;
    }
  });
}

// Cancel video edit
if (videoCancelBtn) {
  videoCancelBtn.addEventListener("click", () => {
    videoForm.reset();
    videoId.value = "";

    videoSubmitBtn.textContent = "ভিডিও প্রকাশ করুন";
    setHidden(videoCancelBtn, true);

    showStatus("ভিডিও সম্পাদনা বাতিল হয়েছে।");
  });
}

// ======================================
// NAVIGATION
// ======================================

document.querySelectorAll(".navbar a").forEach((link) => {
  link.addEventListener("click", () => {
    console.log("Navigation:", link.textContent.trim());
  });
});

// ======================================
// START
// ======================================

console.log("IDRASH Website Ready!");
