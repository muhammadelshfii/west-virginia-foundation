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
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const coursesRef = collection(db, "courses");

const PROGRAMS = [
  { title: "مسار مدير المشاريع المحترف", courses: "6 دورات", duration: "40 ساعة", desc: "من التخطيط حتى التسليم وإدارة المخاطر." },
  { title: "مسار الذكاء الاصطناعي للأعمال", courses: "5 دورات", duration: "28 ساعة", desc: "تطبيقات عملية لرفع إنتاجية الشركات." },
  { title: "مسار التسويق الرقمي الشامل", courses: "7 دورات", duration: "45 ساعة", desc: "تحسين محركات البحث، الإعلانات، وصناعة المحتوى." }
];

const INSTRUCTORS = [
  { name: "د. طارق المنصور", role: "خبير إدارة المشاريع والاستراتيجية" },
  { name: "م. سارة الخطيب", role: "متخصصة الذكاء الاصطناعي وتعلم الآلة" },
  { name: "أ. كريم عادل", role: "استشاري التسويق الرقمي والنمو" },
  { name: "د. ليلى حسن", role: "مدربة القيادة وتطوير المهارات" }
];

let courses = [];
let currentCategory = "الكل";
let searchQuery = "";
let isAdminLoggedIn = false;

const q = query(coursesRef, orderBy("createdAt", "desc"));
onSnapshot(
  q,
  (snapshot) => {
    courses = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    renderCourses();
    renderAdminCoursesList();
  },
  (err) => {
    console.error("Firestore error:", err);
    document.getElementById("coursesGrid").innerHTML =
      `<p style="color:#ff6b6b;">تعذر تحميل الدورات. تأكد من نشر قواعد Firestore وصحة الإعدادات.</p>`;
  }
);

onAuthStateChanged(auth, (user) => {
  isAdminLoggedIn = !!user;
  updateAdminModalView();
});

function renderCourses() {
  const grid = document.getElementById("coursesGrid");
  const filtered = courses.filter((c) => {
    const matchCat = currentCategory === "الكل" || c.category === currentCategory;
    const matchSearch =
      !searchQuery ||
      c.title?.includes(searchQuery) ||
      c.instructor?.includes(searchQuery);
    return matchCat && matchSearch;
  });

  if (!filtered.length) {
    grid.innerHTML = `<p style="color:#C2D0E0;">لا توجد دورات مطابقة حالياً.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (c) => `
    <div class="card">
      <div class="card-thumb">${c.category}</div>
      <div class="card-body">
        <span class="card-cat">${c.category}</span>
        <h3 class="card-title">${c.title}</h3>
        <div class="card-meta">
          <span>${c.instructor}</span>
          <span>${c.duration}</span>
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

function renderAdminCoursesList() {
  const list = document.getElementById("adminCoursesList");
  if (!list) return;
  if (!courses.length) {
    list.innerHTML = `<span style="color:#C2D0E0; font-size:0.85rem;">لا توجد دورات بعد.</span>`;
    return;
  }
  list.innerHTML = courses
    .map(
      (c) => `
    <div style="display:flex; justify-content:space-between; align-items:center; background:#00142B; padding:6px 10px; border-radius:8px; font-size:0.85rem;">
      <span>${c.title}</span>
      <button data-delete-id="${c.id}" style="background:none; border:none; color:#ff6b6b; cursor:pointer; font-family:inherit;">حذف</button>
    </div>
  `
    )
    .join("");

  list.querySelectorAll("[data-delete-id]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (confirm("هل أنت متأكد من حذف هذه الدورة؟")) {
        await deleteDoc(doc(db, "courses", btn.dataset.deleteId));
      }
    });
  });
}

function renderPrograms() {
  document.getElementById("programsGrid").innerHTML = PROGRAMS.map(
    (p) => `
    <div class="card">
      <div class="card-thumb">مسار تدريبي</div>
      <div class="card-body">
        <h3 class="card-title">${p.title}</h3>
        <p style="color:#C2D0E0; font-size:0.9rem; margin-bottom:12px;">${p.desc}</p>
        <div class="card-meta">
          <span>${p.courses}</span>
          <span>${p.duration}</span>
        </div>
      </div>
    </div>
  `
  ).join("");
}

function renderInstructors() {
  document.getElementById("instructorsGrid").innerHTML = INSTRUCTORS.map(
    (i) => `
    <div class="card" style="text-align:center;">
      <div class="card-body">
        <div style="width:64px;height:64px;border-radius:50%;background:#07274D;border:2px solid #B88A3B;margin:0 auto 12px;display:flex;align-items:center;justify-content:center;color:#C99D4E;font-weight:800;font-size:1.2rem;">
          ${i.name.charAt(0)}
        </div>
        <h3 class="card-title">${i.name}</h3>
        <p style="color:#C2D0E0; font-size:0.85rem;">${i.role}</p>
      </div>
    </div>
  `
  ).join("");
}

window.filterByCategory = (cat) => {
  currentCategory = cat;
  document.querySelectorAll("#filterTabs .tab").forEach((btn) => {
    btn.classList.toggle("active", btn.textContent.trim() === cat);
  });
  renderCourses();
  document.getElementById("courses")?.scrollIntoView({ behavior: "smooth" });
};

window.handleSearch = (val) => {
  searchQuery = val.trim();
  renderCourses();
};

window.navigateTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  document.getElementById("navLinks")?.classList.remove("open");
};

window.toggleMenu = () => {
  document.getElementById("navLinks")?.classList.toggle("open");
};

const modal = document.getElementById("adminModal");
function updateAdminModalView() {
  document.getElementById("adminLoginView").style.display = isAdminLoggedIn ? "none" : "block";
  document.getElementById("adminPanelView").style.display = isAdminLoggedIn ? "block" : "none";
}

function openAdminModal() {
  updateAdminModalView();
  modal.classList.add("open");
}

document.getElementById("adminLockBtn")?.addEventListener("click", openAdminModal);
document.getElementById("adminCloseBtn")?.addEventListener("click", () => {
  modal.classList.remove("open");
  document.getElementById("loginError").textContent = "";
});

document.getElementById("adminLoginForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("adminUser").value.trim();
  const password = document.getElementById("adminPass").value;
  const errorEl = document.getElementById("loginError");
  const btn = document.getElementById("loginSubmitBtn");

  errorEl.textContent = "";
  btn.disabled = true;
  btn.textContent = "جاري التحقق...";

  try {
    await signInWithEmailAndPassword(auth, email, password);
    e.target.reset();
  } catch (err) {
    errorEl.textContent = "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
  } finally {
    btn.disabled = false;
    btn.textContent = "تسجيل الدخول";
  }
});

document.getElementById("adminLogoutBtn")?.addEventListener("click", async () => {
  await signOut(auth);
  modal.classList.remove("open");
});

document.getElementById("addCourseForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = document.getElementById("addCourseBtn");
  btn.disabled = true;
  btn.textContent = "جاري الحفظ...";

  try {
    await addDoc(coursesRef, {
      title: document.getElementById("newCourseTitle").value.trim(),
      category: document.getElementById("newCourseCat").value,
      instructor: document.getElementById("newCourseInstructor").value.trim(),
      duration: document.getElementById("newCourseDuration").value.trim(),
      createdAt: serverTimestamp()
    });
    e.target.reset();
    alert("تمت إضافة الدورة وحفظها في قاعدة البيانات!");
  } catch (err) {
    alert("حدث خطأ أثناء الحفظ. تأكد من صلاحيات الحساب.");
  } finally {
    btn.disabled = false;
    btn.textContent = "إضافة الدورة للموقع";
  }
});

renderPrograms();
renderInstructors();