// ── VERANI AUTH MODAL ──

const AUTH_HTML = `
<div class="auth-overlay" id="authOverlay">
  <div class="auth-modal" id="authModal">
    <button class="auth-close" id="authClose">✕</button>

    <div class="auth-brand">
      <span class="auth-logo">VER<span>A</span>NI</span>
    </div>

    <!-- TABS -->
    <div class="auth-tabs">
      <button class="auth-tab active" data-auth="login">შესვლა</button>
      <button class="auth-tab" data-auth="signup">რეგისტრაცია</button>
    </div>

    <!-- LOGIN PANEL -->
    <div class="auth-panel active" id="panel-login">
      <button class="auth-google" id="googleLoginBtn">
        <svg class="google-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        Google-ით შესვლა
      </button>

      <div class="auth-divider"><span>ან ელ-ფოსტით</span></div>

      <div class="auth-field">
        <label class="auth-label">ელ-ფოსტა</label>
        <div class="auth-input-wrap">
          <input type="email" class="auth-input" id="loginEmail" placeholder="name@example.com" autocomplete="email"/>
        </div>
        <div class="field-error" id="loginEmailErr">სწორი ელ-ფოსტა შეიყვანე</div>
      </div>

      <div class="auth-field">
        <label class="auth-label">პაროლი</label>
        <div class="auth-input-wrap">
          <input type="password" class="auth-input" id="loginPassword" placeholder="••••••••" autocomplete="current-password"/>
          <button class="toggle-password" data-target="loginPassword" tabindex="-1">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="eye-icon"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </div>
        <div class="field-error" id="loginPasswordErr">პაროლი სავალდებულოა</div>
      </div>

      <div class="auth-forgot"><a id="forgotLink">პაროლი დაგავიწყდა?</a></div>

      <button class="auth-submit" id="loginSubmit">შესვლა</button>
    </div>

    <!-- SIGNUP PANEL -->
    <div class="auth-panel" id="panel-signup">
      <button class="auth-google" id="googleSignupBtn">
        <svg class="google-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        Google-ით რეგისტრაცია
      </button>

      <div class="auth-divider"><span>ან ელ-ფოსტით</span></div>

      <div class="auth-field">
        <label class="auth-label">სრული სახელი</label>
        <div class="auth-input-wrap">
          <input type="text" class="auth-input" id="signupName" placeholder="ნინო გელაშვილი" autocomplete="name"/>
        </div>
        <div class="field-error" id="signupNameErr">სახელი სავალდებულოა</div>
      </div>

      <div class="auth-field">
        <label class="auth-label">ელ-ფოსტა</label>
        <div class="auth-input-wrap">
          <input type="email" class="auth-input" id="signupEmail" placeholder="name@example.com" autocomplete="email"/>
        </div>
        <div class="field-error" id="signupEmailErr">სწორი ელ-ფოსტა შეიყვანე</div>
      </div>

      <div class="auth-field">
        <label class="auth-label">პაროლი</label>
        <div class="auth-input-wrap">
          <input type="password" class="auth-input" id="signupPassword" placeholder="მინ. 8 სიმბოლო" autocomplete="new-password"/>
          <button class="toggle-password" data-target="signupPassword" tabindex="-1">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="eye-icon"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </div>
        <div class="password-strength" id="strengthBars">
          <div class="strength-bar" id="bar1"></div>
          <div class="strength-bar" id="bar2"></div>
          <div class="strength-bar" id="bar3"></div>
          <div class="strength-bar" id="bar4"></div>
        </div>
        <div class="strength-label" id="strengthLabel"></div>
        <div class="field-error" id="signupPasswordErr">პაროლი მინ. 8 სიმბოლო უნდა იყოს</div>
      </div>

      <div class="auth-field" style="margin-bottom:22px;">
        <label class="auth-label">პაროლის გამეორება</label>
        <div class="auth-input-wrap">
          <input type="password" class="auth-input" id="signupConfirm" placeholder="••••••••" autocomplete="new-password"/>
          <button class="toggle-password" data-target="signupConfirm" tabindex="-1">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="eye-icon"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </div>
        <div class="field-error" id="signupConfirmErr">პაროლები არ ემთხვევა</div>
      </div>

      <button class="auth-submit" id="signupSubmit">ანგარიშის შექმნა</button>

      <div class="auth-terms">
        რეგისტრაციით ეთანხმები <a href="#">წესებსა და პირობებს</a> და <a href="#">კონფიდენციალობის პოლიტიკას</a>.
      </div>
    </div>

    <!-- SUCCESS STATE -->
    <div class="auth-success" id="authSuccess">
      <div class="success-icon">✓</div>
      <h3 id="successTitle">მოგესალმები!</h3>
      <p id="successMsg">შესვლა წარმატებით დასრულდა. Verani-ში კეთილი იყოს შენი მობრძანება.</p>
    </div>

  </div>
</div>
`;

// ── INJECT INTO PAGE ──
document.body.insertAdjacentHTML("beforeend", AUTH_HTML);

// ── ELEMENTS ──
const overlay = document.getElementById("authOverlay");
const tabs = document.querySelectorAll(".auth-tab");

// ── OPEN / CLOSE ──
window.openAuth = function(tab = "login") {
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
  if (tab === "signup") switchTab("signup");
  else switchTab("login");
  document.getElementById("authSuccess").classList.remove("visible");
  document.querySelectorAll(".auth-panel").forEach(p => {
    if (p.classList.contains("active")) p.style.display = "block";
  });
};

function closeAuth() {
  overlay.classList.remove("open");
  document.body.style.overflow = "";
  clearErrors();
}

document.getElementById("authClose").addEventListener("click", closeAuth);
overlay.addEventListener("click", e => { if (e.target === overlay) closeAuth(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeAuth(); });

// ── WIRE SIGNIN BUTTONS ──
document.querySelectorAll(".signin").forEach(btn => {
  btn.addEventListener("click", () => openAuth("login"));
});

// ── TAB SWITCH ──
tabs.forEach(tab => {
  tab.addEventListener("click", () => switchTab(tab.dataset.auth));
});

function switchTab(name) {
  tabs.forEach(t => t.classList.toggle("active", t.dataset.auth === name));
  document.querySelectorAll(".auth-panel").forEach(p => p.classList.remove("active"));
  document.getElementById("panel-" + name).classList.add("active");
  clearErrors();
}

// ── TOGGLE PASSWORD VISIBILITY ──
document.querySelectorAll(".toggle-password").forEach(btn => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.target);
    const isText = input.type === "text";
    input.type = isText ? "password" : "text";
    btn.querySelector(".eye-icon").style.opacity = isText ? "1" : "0.4";
  });
});

// ── VALIDATION HELPERS ──
function showError(id, msg) {
  const el = document.getElementById(id);
  const input = el.previousElementSibling?.querySelector("input") || el.previousElementSibling;
  el.textContent = msg || el.textContent;
  el.classList.add("visible");
  if (input?.classList) input.classList.add("error");
}
function clearError(id) {
  const el = document.getElementById(id);
  const input = el.previousElementSibling?.querySelector("input") || el.previousElementSibling;
  el.classList.remove("visible");
  if (input?.classList) input.classList.remove("error");
}
function clearErrors() {
  document.querySelectorAll(".field-error").forEach(e => e.classList.remove("visible"));
  document.querySelectorAll(".auth-input").forEach(i => i.classList.remove("error"));
}
function isValidEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

// ── PASSWORD STRENGTH ──
document.getElementById("signupPassword").addEventListener("input", function() {
  const val = this.value;
  const bars = [document.getElementById("bar1"), document.getElementById("bar2"),
                document.getElementById("bar3"), document.getElementById("bar4")];
  const label = document.getElementById("strengthLabel");
  bars.forEach(b => b.className = "strength-bar");

  if (!val) { label.textContent = ""; return; }

  let score = 0;
  if (val.length >= 8) score++;
  if (val.length >= 12) score++;
  if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
  if (/[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;

  const levels = [
    { bars: 1, cls: "weak",   label: "სუსტი",       color: "#e24b4a" },
    { bars: 2, cls: "weak",   label: "სუსტი",       color: "#e24b4a" },
    { bars: 3, cls: "medium", label: "საშუალო",     color: "#ef9f27" },
    { bars: 4, cls: "medium", label: "კარგი",       color: "#ef9f27" },
    { bars: 4, cls: "strong", label: "ძლიერი ✓",    color: "#1d9e75" },
  ];
  const lvl = levels[Math.min(score, 4)];
  bars.slice(0, lvl.bars).forEach(b => b.classList.add(lvl.cls));
  label.textContent = lvl.label;
  label.style.color = lvl.color;
});

// ── FORGOT PASSWORD ──
document.getElementById("forgotLink").addEventListener("click", () => {
  const email = document.getElementById("loginEmail").value.trim();
  if (!email || !isValidEmail(email)) {
    showError("loginEmailErr", "ჯერ ელ-ფოსტა შეიყვანე");
    return;
  }
  showSuccess("ლინკი გაგზავნილია", `პაროლის აღდგენის ინსტრუქცია გაიგზავნა: ${email}`);
});

// ── GOOGLE BUTTONS (placeholder) ──
document.getElementById("googleLoginBtn").addEventListener("click", () => {
  simulateLoading(document.getElementById("googleLoginBtn"), "Google-ით შესვლა", () => {
    showSuccess("მოგესალმები!", "Google-ის ანგარიშით შესვლა წარმატებით დასრულდა.");
  });
});
document.getElementById("googleSignupBtn").addEventListener("click", () => {
  simulateLoading(document.getElementById("googleSignupBtn"), "Google-ით რეგისტრაცია", () => {
    showSuccess("კეთილი იყოს მობრძანება!", "ანგარიში წარმატებით შეიქმნა. Verani-ში გახარება გვიხარია!");
  });
});

// ── LOGIN SUBMIT ──
document.getElementById("loginSubmit").addEventListener("click", () => {
  clearErrors();
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  let valid = true;

  if (!email || !isValidEmail(email)) { showError("loginEmailErr"); valid = false; }
  if (!password) { showError("loginPasswordErr"); valid = false; }
  if (!valid) return;

  const btn = document.getElementById("loginSubmit");
  simulateLoading(btn, "შესვლა", () => {
    showSuccess("მოგესალმები!", `${email} — შენი ანგარიში წარმატებით შევიდა Verani-ში.`);
  });
});

// ── SIGNUP SUBMIT ──
document.getElementById("signupSubmit").addEventListener("click", () => {
  clearErrors();
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;
  const confirm = document.getElementById("signupConfirm").value;
  let valid = true;

  if (!name) { showError("signupNameErr"); valid = false; }
  if (!email || !isValidEmail(email)) { showError("signupEmailErr"); valid = false; }
  if (password.length < 8) { showError("signupPasswordErr"); valid = false; }
  if (confirm !== password) { showError("signupConfirmErr"); valid = false; }
  if (!valid) return;

  const btn = document.getElementById("signupSubmit");
  simulateLoading(btn, "ანგარიშის შექმნა", () => {
    showSuccess("კეთილი იყოს მობრძანება!", `${name}, Verani-ში გახარება გვიხარია! შენი პროფილი მზადაა.`);
  });
});

// ── HELPERS ──
function simulateLoading(btn, originalText, callback) {
  btn.classList.add("loading");
  btn.disabled = true;
  setTimeout(() => {
    btn.classList.remove("loading");
    btn.disabled = false;
    callback();
  }, 1400);
}

function showSuccess(title, msg, isSignup) {
  document.querySelectorAll(".auth-panel, .auth-tabs").forEach(el => el.style.display = "none");
  document.querySelector(".auth-brand").style.display = "none";
  const success = document.getElementById("authSuccess");
  document.getElementById("successTitle").textContent = title;
  document.getElementById("successMsg").textContent = msg;
  success.classList.add("visible");
  // store logged-in state
  const nameInput = document.getElementById("signupName") || document.getElementById("loginEmail");
  const name = nameInput ? nameInput.value.trim() : "";
  if (name) {
    const initials = name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();
    localStorage.setItem("verani_logged_in", JSON.stringify({ name, initials }));
  }
  // redirect to profile after 1.5s
  setTimeout(() => {
    closeAuth();
    window.location.href = "profile.html";
  }, 1500);
}
