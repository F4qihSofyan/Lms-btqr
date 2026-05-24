const fs = require('fs');

const files = fs.readdirSync('.').filter(f => f.endsWith('.html') && !f.includes('tryout.html'));

// Link Try Out in sidebar
for (let file of files) {
  let content = fs.readFileSync(file, 'utf8');
  if (content.includes('<i class="fas fa-vial"></i></span> Try Out')) {
    let replaced = content.replace(/<a href="#" >(<span class="nav-icon"><i class="fas fa-vial"></i><\/span> Try Out)<\/a>/g, '<a href="tryout.html" >$1</a>');
    replaced = replaced.replace(/<a href="#" id="nav-tryout">(<span class="nav-icon"><i class="fas fa-vial"></i><\/span> Try Out)<\/a>/g, '<a href="tryout.html" id="nav-tryout">$1</a>');
    
    // Safety check for exact strings
    replaced = replaced.replace('<a href="#" ><span class="nav-icon"><i class="fas fa-vial"></i></span> Try Out</a>', '<a href="tryout.html" ><span class="nav-icon"><i class="fas fa-vial"></i></span> Try Out</a>');
    replaced = replaced.replace('<a href="#" id="nav-tryout"><span class="nav-icon"><i class="fas fa-vial"></i></span> Try Out</a>', '<a href="tryout.html" id="nav-tryout"><span class="nav-icon"><i class="fas fa-vial"></i></span> Try Out</a>');

    fs.writeFileSync(file, replaced);
  }
}

// Create tryout.html
let template = fs.readFileSync('courses.html', 'utf8');

// Title
template = template.replace('<title>LMS BTQR - Mata Pelajaran</title>', '<title>LMS BTQR - Try Out UKMPPG</title>');

// Sidebar Active
template = template.replace('<a href="courses.html" class="active">', '<a href="courses.html" >');
template = template.replace('<a href="tryout.html" >', '<a href="tryout.html" class="active">');
template = template.replace('<a href="tryout.html" id="nav-tryout">', '<a href="tryout.html" id="nav-tryout" class="active">');

// Hero Section
const newHero = `<div class="hero-section">
        <h1>Simulasi Try Out UKMPPG</h1>
        <p>Uji kesiapan Anda untuk Ujian Pengetahuan (UP) Nasional dengan simulasi Computer Based Test (CBT) standar Kementerian Agama.</p>
        <div class="hero-stats">
          <div class="stat-badge"><i class="fas fa-vial"></i> 3 Paket Tersedia</div>
          <div class="stat-badge"><i class="fas fa-clock"></i> Timer Otomatis</div>
          <div class="stat-badge"><i class="fas fa-bullseye"></i> Analisis Skor Standar Kemenag</div>
        </div>
      </div>`;
template = template.replace(/<div class="hero-section">[\s\S]*?<\/div>/, newHero);

// Main Content (Grid)
const tryoutGrid = `<div class="course-grid" id="courseGrid">
          <!-- Try Out Pedagogik -->
          <div class="course-card animate-fade-up delay-1">
            <div class="card-image" style="background: linear-gradient(135deg, #0b6b5c, #074d42); display: flex; align-items: center; justify-content: center; height: 160px; position:relative">
              <span class="level-badge" style="position:absolute; top:12px; right:12px;">Paket 1</span>
              <div style="color:white; font-size:64px"><i class="fas fa-book-open"></i></div>
            </div>
            <div class="card-content">
              <div class="category">Kompetensi Pedagogik</div>
              <h3>Try Out UP - Pedagogik</h3>
              <p>Simulasi soal-soal teori dan praktik metode pendidikan standar dosen/guru Kemenag.</p>
              <div class="card-meta" style="margin-top:16px">
                <span class="modules"><i class="fas fa-edit"></i> 60 Soal</span>
                <span><i class="fas fa-clock"></i> 90 Menit</span>
              </div>
            </div>
            <div style="padding:0 20px 20px">
              <a href="quiz.html?course=nahwu&module=1&type=posttest" class="btn btn-primary btn-sm" style="width:100%">Mulai Try Out →</a>
            </div>
          </div>

          <!-- Try Out Profesional -->
          <div class="course-card animate-fade-up delay-2">
            <div class="card-image" style="background: linear-gradient(135deg, #1d976c, #0b6b5c); display: flex; align-items: center; justify-content: center; height: 160px; position:relative">
              <span class="level-badge" style="position:absolute; top:12px; right:12px;">Paket 2</span>
              <div style="color:white; font-size:64px">🧠</div>
            </div>
            <div class="card-content">
              <div class="category">Kompetensi Profesional</div>
              <h3>Try Out UP - Profesional</h3>
              <p>Simulasi uji pendalaman materi Bahasa Arab (Nahwu, Shorof, Qira'ah, dst).</p>
              <div class="card-meta" style="margin-top:16px">
                <span class="modules"><i class="fas fa-edit"></i> 100 Soal</span>
                <span><i class="fas fa-clock"></i> 120 Menit</span>
              </div>
            </div>
            <div style="padding:0 20px 20px">
              <a href="quiz.html?course=nahwu&module=2&type=posttest" class="btn btn-primary btn-sm" style="width:100%">Mulai Try Out →</a>
            </div>
          </div>

          <!-- Try Out Nasional -->
          <div class="course-card animate-fade-up delay-3" style="opacity:0.85">
            <div class="card-image" style="background: linear-gradient(135deg, #e67e22, #d35400); filter: grayscale(50%); display: flex; align-items: center; justify-content: center; height: 160px; position:relative">
              <span class="level-badge" style="position:absolute; top:12px; right:12px; background:var(--clr-danger)">Terkunci</span>
              <div style="color:white; font-size:64px"><i class="fas fa-bullseye"></i></div>
            </div>
            <div class="card-content">
              <div class="category">Simulasi UP Final</div>
              <h3>Try Out UKMPPG Nasional</h3>
              <p>Hanya dapat diakses setelah Mahasiswa tuntas mengikuti <b>Kelas Induksi</b> bersama dosen.</p>
              <div class="card-meta" style="margin-top:16px">
                <span class="modules"><i class="fas fa-edit"></i> 120 Soal</span>
                <span><i class="fas fa-clock"></i> 180 Menit</span>
              </div>
            </div>
            <div style="padding:0 20px 20px">
              <button class="btn btn-outline btn-sm" style="width:100%; border-color:#ccc; color:#888; cursor:not-allowed" disabled>🔒 Menunggu Induksi</button>
            </div>
          </div>
        </div>`;

template = template.replace(/<div class="course-grid" id="courseGrid">[\s\S]*<\/div>\s*<\/div>/, tryoutGrid + '\n      </div>');

fs.writeFileSync('tryout.html', template);
console.log('tryout.html generated and links updated.');
