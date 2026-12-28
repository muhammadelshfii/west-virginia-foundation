import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, collection, addDoc, deleteDoc, doc, onSnapshot, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const coursesRef = collection(db, "courses");

const PROGRAMS = [
  { title: "مسار القيادة التنفيذية", courses: "6 دورات", duration: "40 ساعة", desc: "بناء الفرق واتخاذ القرار." },
  { title: "مسار الذكاء الاصطناعي", courses: "5 دورات", duration: "28 ساعة", desc: "تطبيقات عملية للأعمال." },
  { title: "مسار التسويق الرقمي", courses: "7 دورات", duration: "45 ساعة", desc: "النمو والإعلانات والمحتوى." }
];

const INSTRUCTORS = [
  { name: "د. طارق المنصور", role: "خبير إدارة المشاريع" },
  { name: "م. سارة الخطيب", role: "متخصصة الذكاء الاصطناعي" },
  { name: "أ. كريم عادل", role: "استشاري التسويق الرقمي" }
];

let courses = [];
let currentCategory = "الكل";
let searchQuery = "";
let isAdminLoggedIn = false;

function navigateTo(pageName) {
  document.querySelectorAll(".page-view").forEach((el) => el.classList.remove("active"));
  document.getElementById(`page-${pageName}`)?.classList.add("active");
  document.querySelectorAll(".nav-links button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === pageName);
  });
  document.getElementById("navLinks")?.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-page]").forEach((btn) => {
  btn.addEventListener("click", () => navigateTo(btn.dataset.page));
});

document.getElementById("mobileToggle")?.addEventListener("click", () => {
  document.getElementById("navLinks")?.classList.toggle("open");
});

document.getElementById("globalSearch")?.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim();
  navigateTo("courses");
  renderCourses();
});

document.querySelectorAll("#filterTabs .tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    currentCategory = tab.dataset.cat;
    document.querySelectorAll("#filterTabs .tab").forEach((t) => t.classList.toggle("active", t === tab));
    renderCourses();
  });
});

function openCourseDetails(course) {
  const lessons = course.lessons?.length
    ? course.lessons
    : ["مقدمة وأهداف الدورة", "الأدوات الأساسية والتطبيق", "دراسة حالة عملية", "الخلاصة والتقييم"];

  document.getElementById("courseDetailsBox").innerHTML = `
    <span class="card-cat">${course.category || "دورة تدريبية"}</span>
    <h2 style="margin:6px 0 10px;">${course.title}</h2>
    <p style="color:#C2D0E0; margin-bottom:14px;">${course.description || "دورة تدريبية متكاملة ضمن برامج مؤسسة ويست فيرجينيا."}</p>
    <div style="display:flex; gap:20px; color:#C99D4E; font-weight:700; margin-bottom:18px;">
      <span>المدرب: ${course.instructor || "غير محدد"}</span>
      <span>المدة: ${course.duration || "غير محددة"}</span>
    </div>
    <h3>محتوى الدروس</h3>
    <div class="lessons-list">
      ${lessons.map((l, i) => `<div class="lesson-item"><span>${i + 1}. ${l}</span><span style="color:#C99D4E;">فيديو</span></div>`).join("")}
    </div>
  `;
  navigateTo("course-details");
}

function renderCourses() {
  const filtered = courses.filter((c) => {
    const matchCat = currentCategory === "الكل" || c.category === currentCategory;
    const matchSearch = !searchQuery || c.title?.includes(searchQuery) || c.instructor?.includes(searchQuery);
    return matchCat && matchSearch;
  });

  const makeCard = (c) => `
    <div class="card" data-course-id="${c.id}">
      <div class="card-thumb">${c.category || "دورة"}</div>
      <div class="card-body">
        <span class="card-cat">${c.category || ""}</span>
        <h3 class="card-title">${c.title}</h3>
        <div class="card-meta"><span>${c.instructor || ""}</span><span>${c.duration || ""}</span></div>
      </div>
    </div>
  `;

  const grid = document.getElementById("coursesGrid");
  const homeGrid = document.getElementById("homeCoursesGrid");
  const html = filtered.length ? filtered.map(makeCard).join("") : `<p style="color:#C2D0E0;">لا توجد دورات مطابقة.</p>`;
  grid.innerHTML = html;
  homeGrid.innerHTML = courses.slice(0, 3).map(makeCard).join("") || `<p style="color:#C2D0E0;">أضف أول دورة من لوحة الأدمن.</p>`;

  document.querySelectorAll("[data-course-id]").forEach((card) => {
    card.addEventListener("click", () => {
      const found = courses.find((x) => x.id === card.dataset.courseId);
      if (found) openCourseDetails(found);
    });
  });
}

function renderAdminList() {
  const list = document.getElementById("adminCoursesList");
  if (!list) return;
  list.innerHTML = courses.map((c) => `
    <div style="display:flex; justify-content:space-between; background:#00142B; padding:6px 10px; border-radius:8px; font-size:0.85rem;">
      <span>${c.title}</span>
      <button data-del="${c.id}" style="background:none; border:none; color:#ff6b6b; cursor:pointer; font-family:inherit;">حذف</button>
    </div>
  `).join("");

  list.querySelectorAll("[data-del]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (confirm("حذف الدورة؟")) await deleteDoc(doc(db, "courses", btn.dataset.del));
    });
  });
}

document.getElementById("programsGrid").innerHTML = PROGRAMS.map((p) => `
  <div class="card"><div class="card-thumb">مسار</div><div class="card-body"><h3 class="card-title">${p.title}</h3><p style="color:#C2D0E0;font-size:0.9rem;">${p.desc}</p><div class="card-meta"><span>${p.courses}</span><span>${p.duration}</span></div></div></div>
`).join("");

document.getElementById("instructorsGrid").innerHTML = INSTRUCTORS.map((i) => `
  <div class="card" style="text-align:center;"><div class="card-body"><h3 class="card-title">${i.name}</h3><p style="color:#C2D0E0;font-size:0.85rem;">${i.role}</p></div></div>
`).join("");

document.getElementById("businessQuoteBtn")?.addEventListener("click", () => {
  alert("تم استلام طلب عرض السعر.");
});

// Firestore listener
onSnapshot(query(coursesRef, orderBy("createdAt", "desc")), (snap) => {
  courses = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  renderCourses();
  renderAdminList();
}, (err) => {
  console.error(err);
  document.getElementById("coursesGrid").innerHTML = `<p style="color:#ff6b6b;">تعذر قراءة Firestore. تأكد من نشر Rules.</p>`;
});

// Admin Auth & Modal
const modal = document.getElementById("adminModal");
function syncModal() {
  document.getElementById("adminLoginView").style.display = isAdminLoggedIn ? "none" : "block";
  document.getElementById("adminPanelView").style.display = isAdminLoggedIn ? "block" : "none";
}

onAuthStateChanged(auth, (user) => {
  isAdminLoggedIn = !!user;
  syncModal();
});

document.getElementById("adminLockBtn")?.addEventListener("click", () => {
  syncModal();
  modal.classList.add("open");
});

document.getElementById("adminCloseBtn")?.addEventListener("click", () => {
  modal.classList.remove("open");
  document.getElementById("loginError").textContent = "";
});

document.getElementById("adminLoginForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const errorEl = document.getElementById("loginError");
  errorEl.textContent = "";
  try {
    await signInWithEmailAndPassword(auth, document.getElementById("adminUser").value.trim(), document.getElementById("adminPass").value);
    e.target.reset();
  } catch (err) {
    errorEl.textContent = `فشل الدخول: ${err.code || "تحقق من البيانات"}`;
  }
});

document.getElementById("adminLogoutBtn")?.addEventListener("click", async () => {
  await signOut(auth);
  modal.classList.remove("open");
});

document.getElementById("addCourseForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    await addDoc(coursesRef, {
      title: document.getElementById("newCourseTitle").value.trim(),
      category: document.getElementById("newCourseCat").value,
      instructor: document.getElementById("newCourseInstructor").value.trim(),
      duration: document.getElementById("newCourseDuration").value.trim(),
      description: document.getElementById("newCourseDesc").value.trim(),
      createdAt: serverTimestamp()
    });
    e.target.reset();
    alert("تمت إضافة الدورة.");
  } catch (err) {
    alert(`تعذر الحفظ: ${err.code || err.message}`);
  }
});
