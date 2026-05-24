const fs = require('fs');

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

const newNav = `      <nav class="sidebar-nav" style="gap: 4px; display: flex; flex-direction: column;">
        <a href="dashboard.html" id="nav-dashboard"><span class="nav-icon"><i class="fas fa-th-large"></i></span> Dashboard</a>
        <a href="profile.html" id="nav-profile"><span class="nav-icon"><i class="fas fa-user"></i></span> Profile</a>
        <a href="#" id="nav-pakta"><span class="nav-icon"><i class="fas fa-book"></i></span> Pakta Integritas</a>
        <a href="courses.html" id="nav-modul"><span class="nav-icon"><i class="fas fa-book"></i></span> Modul</a>
        <a href="induksi.html" id="nav-induksi"><span class="nav-icon"><i class="fas fa-chalkboard-teacher"></i></span> Induksi</a>
        <a href="tryout.html" id="nav-tryout"><span class="nav-icon"><i class="fas fa-vial"></i></span> Try Out</a>
      </nav>`;

for (let file of files) {
  let content = fs.readFileSync(file, 'utf8');
  if (!content.includes('sidebar-nav')) continue;
  
  let replaced = content.replace(/<nav class="sidebar-nav">[\s\S]*?<\/nav>/, newNav);
  
  // Set active class based on filename
  if (file === 'dashboard.html') {
    replaced = replaced.replace('id="nav-dashboard"', 'class="active"');
  } else if (file === 'profile.html') {
    replaced = replaced.replace('id="nav-profile"', 'class="active"');
  } else if (file === 'induksi.html') {
    replaced = replaced.replace('id="nav-induksi"', 'class="active"');
  } else if (file === 'tryout.html') {
    replaced = replaced.replace('id="nav-tryout"', 'class="active"');
  } else if (['courses.html', 'course-detail.html', 'quiz.html', 'material.html', 'forum.html', 'task-upload.html'].includes(file)) {
    replaced = replaced.replace('id="nav-modul"', 'class="active"');
  }

  // Remove other ids securely
  replaced = replaced.replace(/id="nav-(dashboard|profile|pakta|modul|induksi|tryout)"/g, '');

  fs.writeFileSync(file, replaced);
}
console.log('Done replacing nav in HTML files.');
