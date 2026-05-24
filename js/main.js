/* ============================================
   LMS BTQR - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initSidebar();
  initModuleAccordion();
  initLoginForm();
  initPasswordToggle();
  initDropdowns();
  initEmptyLinks();
  initDualLogin();
  
  // Custom functional logic
  syncGlobalUI();
  initNotifications();
  
  // Only init progress animation if progress-fill exists
  if(document.querySelector('.progress-fill')) {
    initProgressAnimations();
  }
});

/* --- Intercept Empty Links --- */
function initEmptyLinks() {
  document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const text = link.textContent.replace(/[^a-zA-Z0-9 ]/g, '').trim();
      showNotification('Fitur "' + text + '" masuk daftar tunggu untuk tahap pengembangan berikutnya.', 'info');
    });
  });
}

/* --- Sync Global UI with LMS Storage --- */
function syncGlobalUI() {
  if (typeof LMS === 'undefined') return;

  const user = LMS.getUser();
  if (!user && !window.location.pathname.endsWith('index.html') && !window.location.pathname.endsWith('/')) {
    // If not logged in and not on index, redirect to login
    window.location.href = 'index.html';
    return;
  }

  // Role Protection
  const isStudentPage = !window.location.pathname.includes('admin-');
  const isAdminPage = window.location.pathname.includes('admin-');

  if (user && user.role === 'Pelajar' && isAdminPage) {
    window.location.href = 'dashboard.html';
  }
  if (user && user.role === 'Admin' && isStudentPage && !window.location.pathname.endsWith('index.html')) {
    window.location.href = 'admin-dashboard.html';
  }

  // Update user info in UI
  if (user) {
    document.querySelectorAll('.avatar, .user-avatar').forEach(el => el.textContent = user.initials);
    document.querySelectorAll('.user-menu span, #sidebarName, #topbarName').forEach(el => el.textContent = user.shortName);
    
    // Start session timer
    LMS.startTimer();
    
    // Check Pakta Integritas
    if (!user.pactAgreed && !window.location.pathname.endsWith('index.html') && !window.location.pathname.endsWith('/')) {
      showPaktaIntegritas(user);
    }
  }
}

/* --- Pakta Integritas Modal --- */
function showPaktaIntegritas(user) {
  const modal = document.createElement('div');
  modal.className = 'pakta-modal-overlay';
  modal.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.8);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(5px);';
  
  modal.innerHTML = `
    <div style="background:var(--clr-bg-card);border-radius:var(--radius-lg);padding:40px;max-width:600px;width:100%;box-shadow:var(--shadow-lg);animation:fadeInUp 0.4s ease;">
      <h2 style="color:var(--clr-primary);margin-bottom:16px;display:flex;align-items:center;gap:12px"><i class="fas fa-scroll" style="font-size:1.5rem"></i> Pakta Integritas</h2>
      <p style="margin-bottom:20px;line-height:1.6;color:var(--clr-text)">Sebelum memulai sesi pembelajaran di LMS BTQR, Anda diwajibkan untuk menyetujui Fakta Integritas berikut:</p>
      
      <div style="background:var(--clr-bg);padding:24px;border-radius:var(--radius-md);border:1px solid var(--clr-border);margin-bottom:24px;max-height:200px;overflow-y:auto;font-size:0.9rem;line-height:1.7;">
        <ol style="padding-left:20px;margin:0">
          <li style="margin-bottom:12px">Saya bersedia mengikuti seluruh rangkaian pembelajaran bahasa Arab dengan sungguh-sungguh dan disiplin.</li>
          <li style="margin-bottom:12px">Saya akan mengerjakan seluruh Pre-Test, Tugas, Resume, dan Post-Test secara mandiri dan jujur.</li>
          <li style="margin-bottom:12px">Saya setuju bahwa ketidakhadiran dalam sesi sinkronus (Zoom/Meet) tanpa alasan yang syar'i akan berdampak pada nilai akhir.</li>
          <li style="margin-bottom:0">Saya berkomitmen menjaga adab menuntut ilmu dan menghormati Dosen serta sesama peserta didik dalam forum diskusi.</li>
        </ol>
      </div>
      
      <div style="margin-bottom:24px">
        <label style="display:block;font-weight:600;margin-bottom:8px;font-size:0.9rem">Ketik nama lengkap Anda <strong>(${user.name})</strong> sebagai bentuk tanda tangan digital:</label>
        <input type="text" id="pactSignature" class="task-textarea" style="min-height:auto;padding:12px;width:100%" placeholder="Ketik nama lengkap di sini...">
        <p id="pactError" style="color:var(--clr-danger);font-size:0.85rem;margin-top:8px;display:none;">Nama yang diketik tidak sesuai.</p>
      </div>
      
      <button id="btnAgreePact" class="btn btn-primary btn-lg" style="width:100%">Saya Setuju & Lanjutkan Belajar</button>
    </div>
  `;
  
  document.body.appendChild(modal);
  document.body.style.overflow = 'hidden';
  
  document.getElementById('btnAgreePact').addEventListener('click', () => {
    const input = document.getElementById('pactSignature').value.trim();
    if (input.toLowerCase() !== user.name.toLowerCase()) {
      document.getElementById('pactError').style.display = 'block';
    } else {
      user.pactAgreed = true;
      LMS.setUser(user);
      modal.remove();
      document.body.style.overflow = '';
      showNotification('Terima kasih, Anda telah menyetujui Fakta Integritas.', 'success');
    }
  });
}

/* --- Sidebar Toggle (Mobile) --- */
function initSidebar() {
  const menuToggle = document.querySelector('.menu-toggle');
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');

  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      if (overlay) overlay.classList.toggle('show');
    });
  }
  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('show');
    });
  }
}

/* --- Module Accordion --- */
function initModuleAccordion() {
  const moduleHeaders = document.querySelectorAll('.module-header');
  moduleHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const moduleItem = header.parentElement;
      const isOpen = moduleItem.classList.contains('open');
      // Close all others
      document.querySelectorAll('.module-item.open').forEach(item => {
        if (item !== moduleItem) {
          item.classList.remove('open');
        }
      });
      moduleItem.classList.toggle('open', !isOpen);
    });
  });
}

/* --- Dual Login & Google Simulation --- */
function initDualLogin() {
  window.toggleAdminForm = () => {
    const sLogin = document.getElementById('studentLogin');
    const aForm = document.getElementById('loginForm');
    if(!sLogin || !aForm) return;

    if(sLogin.style.display === 'none') {
      sLogin.style.display = 'block';
      aForm.style.display = 'none';
    } else {
      sLogin.style.display = 'none';
      aForm.style.display = 'block';
    }
  };

  window.loginWithGoogle = () => {
    const btn = document.querySelector('.google-btn');
    if(btn) {
      btn.innerHTML = '<span class="spinner"></span> Menghubungkan ke Google...';
      btn.disabled = true;
    }

    setTimeout(() => {
      const student = LMS.getDefaultUser();
      student.role = 'Pelajar';
      LMS.setUser(student);
      window.location.href = 'dashboard.html';
    }, 1200);
  };
}

/* --- Admin Login Form --- */
function initLoginForm() {
  const loginForm = document.getElementById('loginForm');
  if (!loginForm) return;

  if (typeof LMS !== 'undefined') LMS.init();

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (!email || !password) {
      showNotification('Mohon isi semua kolom!', 'warning');
      return;
    }

    const btn = loginForm.querySelector('.btn-primary');
    btn.innerHTML = '<span class="spinner"></span> Memverifikasi...';
    btn.disabled = true;

    setTimeout(() => {
      // Simple credential check for demo
      if (email === 'admin@btqr.com' && password === 'admin123') {
        const admin = LMS.getDefaultAdmin();
        LMS.setUser(admin);
        window.location.href = 'admin-dashboard.html';
      } else {
        showNotification('Email atau Password Admin salah!', 'error');
        btn.innerHTML = 'Masuk Admin';
        btn.disabled = false;
      }
    }, 1000);
  });
}

/* --- Password Toggle --- */
function initPasswordToggle() {
  const toggleBtns = document.querySelectorAll('.toggle-password');
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.parentElement.querySelector('input');
      if (input.type === 'password') {
        input.type = 'text';
        btn.innerHTML = '<i class="fas fa-eye-slash"></i>';
      } else {
        input.type = 'password';
        btn.innerHTML = '<i class="fas fa-eye"></i>';
      }
    });
  });
}

/* --- Progress Bar Animations --- */
function initProgressAnimations() {
  const progressBars = document.querySelectorAll('.progress-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const width = fill.getAttribute('data-width');
        if (width) {
          setTimeout(() => {
            fill.style.width = width + '%';
          }, 300);
        }
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.5 });

  progressBars.forEach(bar => {
    bar.style.width = '0';
    observer.observe(bar);
  });
}

/* --- Dropdown Menus --- */
function initDropdowns() {
  const userMenu = document.querySelector('.user-menu');
  if (!userMenu) return;

  userMenu.addEventListener('click', (e) => {
    e.stopPropagation();
    let dropdown = document.querySelector('.dropdown-menu');
    if (!dropdown) {
      // Create dropdown if doesn't exist
      dropdown = document.createElement('div');
      dropdown.className = 'dropdown-menu';
      dropdown.style.cssText = 'position:absolute;top:100%;right:32px;background:white;border-radius:var(--radius-md);box-shadow:var(--shadow-lg);padding:8px;min-width:200px;z-index:99;display:none;flex-direction:column;gap:4px;border:1px solid var(--clr-border);';
      dropdown.innerHTML = `
        <a href="profile.html" style="padding:10px 16px;color:var(--clr-text);border-radius:var(--radius-sm);display:flex;align-items:center;gap:8px;"><i class="fas fa-user"></i> Profil Saya</a>
        <a href="#" class="danger" onclick="logout(); return false;" style="padding:10px 16px;color:var(--clr-danger);border-radius:var(--radius-sm);display:flex;align-items:center;gap:8px;"><i class="fas fa-sign-out-alt"></i> Keluar</a>
      `;
      userMenu.parentElement.appendChild(dropdown);
      // Add hover styles dynamically
      const style = document.createElement('style');
      style.innerHTML = '.dropdown-menu a:hover{background:var(--clr-bg)} .dropdown-menu a.danger:hover{background:#fdedec}';
      document.head.appendChild(style);
    }
    
    dropdown.style.display = dropdown.style.display === 'none' || !dropdown.style.display ? 'flex' : 'none';
  });

  document.addEventListener('click', () => {
    const dropdown = document.querySelector('.dropdown-menu');
    if(dropdown) dropdown.style.display = 'none';
  });
}

/* --- Notification Toast --- */
function showNotification(message, type = 'info') {
  const existing = document.querySelector('.toast-notification');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast-notification toast-${type}`;
  toast.innerHTML = `
    <span>${message}</span>
    <button onclick="this.parentElement.remove()" style="background:none;color:inherit;font-size:1.2rem;margin-left:auto">&times;</button>
  `;
  
  Object.assign(toast.style, {
    position: 'fixed',
    top: '24px',
    right: '24px',
    padding: '14px 20px',
    borderRadius: '12px',
    background: type === 'warning' ? '#fef3e6' : type === 'success' ? '#e8f8f0' : '#ebf5fb',
    color: type === 'warning' ? '#e67e22' : type === 'success' ? '#27ae60' : '#3498db',
    boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
    zIndex: '9999',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontWeight: '600',
    fontSize: '0.9rem',
    animation: 'fadeInUp 0.3s ease',
    fontFamily: 'Inter, sans-serif',
  });

  document.body.appendChild(toast);
  setTimeout(() => {
    if(document.body.contains(toast)) {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }
  }, 4000);
}

/* --- Notifications System (Global) --- */
function initNotifications() {
  if (typeof LMS === 'undefined') return;
  
  const unread = LMS.getUnreadCount();
  const dots = document.querySelectorAll('.notif-dot, #notifDot');
  dots.forEach(dot => {
    dot.style.display = unread > 0 ? 'block' : 'none';
  });

  // Attach click listener to any .notif-btn that doesn't have it
  document.querySelectorAll('.notif-btn').forEach(btn => {
    if (!btn.getAttribute('onclick')) {
      btn.addEventListener('click', () => toggleNotif());
    }
  });
}

window.toggleNotif = function() {
  if (typeof LMS === 'undefined') return;

  let el = document.getElementById('notifDropdown');
  
  // Create dropdown dynamically if it doesn't exist
  if (!el) {
    el = document.createElement('div');
    el.id = 'notifDropdown';
    el.className = 'card';
    el.style.cssText = 'display:none; position:absolute; top:var(--navbar-height); right:32px; z-index:90; width:300px; box-shadow:var(--shadow-lg); background:white;';
    el.innerHTML = `
      <div class="card-header" style="padding:12px 16px"><h3>Notifikasi</h3></div>
      <div class="card-body" id="notifList" style="padding:0; max-height:300px; overflow-y:auto"></div>
    `;
    const mainArea = document.querySelector('.main-content') || document.body;
    mainArea.appendChild(el);
  }

  if (el.style.display === 'none' || !el.style.display) {
    el.style.display = 'block';
    const notifs = LMS.getNotifications();
    let html = '';
    notifs.forEach(n => {
      html += `
        <div style="padding:12px 16px; border-bottom:1px solid var(--clr-border); background: ${n.read ? 'white' : 'var(--clr-primary-light)'}">
          <div style="display:flex;gap:12px">
            <span style="font-size:1.2rem">${n.icon}</span>
            <div>
              <h5 style="margin:0;font-size:0.85rem">${n.title}</h5>
              <p style="margin:0;font-size:0.75rem;color:var(--clr-text-secondary)">${n.message}</p>
            </div>
          </div>
        </div>
      `;
      LMS.markNotificationRead(n.id);
    });
    const list = document.getElementById('notifList');
    if (list) list.innerHTML = html || '<div style="padding:16px;text-align:center">Kosong</div>';
    
    // Hide all dots
    document.querySelectorAll('.notif-dot, #notifDot').forEach(dot => dot.style.display = 'none');
  } else {
    el.style.display = 'none';
  }
};

/* --- Custom Confirm Modal (WebView Safe) --- */
window.lmsConfirm = function(message, onConfirm) {
  const overlay = document.createElement('div');
  overlay.className = 'custom-confirm-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.6);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;animation:fadeIn 0.2s';
  
  const box = document.createElement('div');
  box.style.cssText = 'max-width:400px;width:100%;background:white;padding:24px;border-radius:12px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,0.2);animation:fadeInUp 0.3s ease';
  
  box.innerHTML = `
    <div style="font-size:3rem;color:var(--clr-warning);margin-bottom:16px"><i class="fas fa-exclamation-triangle"></i></div>
    <h3 style="margin-bottom:12px;color:var(--clr-text)">Konfirmasi</h3>
    <p style="margin-bottom:24px;color:var(--clr-text-secondary);line-height:1.5">${message}</p>
    <div style="display:flex;gap:12px;justify-content:center">
      <button id="btnCfmCancel" class="btn btn-outline" style="flex:1">Batal</button>
      <button id="btnCfmOk" class="btn btn-primary" style="flex:1">Yakin</button>
    </div>
  `;
  
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  
  document.getElementById('btnCfmCancel').onclick = () => overlay.remove();
  document.getElementById('btnCfmOk').onclick = () => {
    overlay.remove();
    onConfirm();
  };
};

/* --- Logout --- */
function logout() {
  lmsConfirm('Apakah Anda yakin ingin keluar?', () => {
    if (typeof LMS !== 'undefined') LMS.logout();
    window.location.href = 'index.html';
  });
}
