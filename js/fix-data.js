const fs = require('fs');

let content = fs.readFileSync('js/data.js', 'utf8');

const nahwuOriginal = `        questions: [
          {
            q: 'Apa pengertian ilmu Nahwu secara etimologi (bahasa)?',
            options: ['Membaca', 'Menulis', 'Arah atau tujuan', 'Bentuk kata'],
            correct: 2
          },
          {
            q: 'Fokus utama dari ilmu Nahwu adalah...',
            options: ['Asal-usul kata', 'Harakat akhir sebuah kata dalam kalimat', 'Makna kiasan kata', 'Cara pengucapan huruf'],
            correct: 1
          },
          {
            q: 'Siapakah tokoh yang pertama kali diperintahkan Ali bin Abi Thalib untuk menyusun kaidah Nahwu?',
            options: ['Sibawaih', 'Abu Al-Aswad Ad-Du\\'ali', 'Al-Khalil bin Ahmad', 'Ibnu Malik'],
            correct: 1
          },
          {
            q: 'Jika harakat akhir dari kata "زَيْد" berubah menjadi "زَيْدًا", ini merupakan pembahasan dalam ilmu...',
            options: ['Shorof', 'Balaghah', 'Nahwu', 'Mantiq'],
            correct: 2
          },
          {
            q: 'Tujuan utama mempelajari Nahwu menurut para ulama terdahulu adalah...',
            options: ['Agar bisa menulis puisi', 'Menjaga Al-Qur\\'an dan Hadits dari kesalahan baca', 'Mencari pekerjaan', 'Berdebat'],
            correct: 1
          }
        ]`;

// 1. Replace Nahwu Modul 1 Pre-Test (which currently holds 120 generated questions)
// The bad 120 questions block in nahwu start around line 170.
const nahwuPretestMatch = content.match(/pretest:\s*\{\s*title:\s*'Pre-Test Modul 1: Pengantar Ilmu Nahwu',[\s\S]*?passingScore:\s*70,\s*questions:\s*\[[\s\S]*?\]\n      \},\n      posttest:/);

if (nahwuPretestMatch) {
  let innerReplacement = nahwuPretestMatch[0].replace(/questions:\s*\[[\s\S]*?\]\n/, nahwuOriginal + '\n');
  content = content.replace(nahwuPretestMatch[0], innerReplacement);
  console.log("Restored Nahwu Modul 1 Pretest.");
}

// 2. Generate 120 new dummy questions for Try Out Final
const categories = ['Nahwu', 'Shorof', 'Qira\'ah', 'Muhadatsah'];
let newQuestions = [];
for (let i = 1; i <= 120; i++) {
  let cat = categories[(i - 1) % categories.length];
  newQuestions.push({
    q: `[Soal No. ${i} - ${cat}] Manakah pernyataan berikut yang paling tepat mengenai materi ${cat} tingkat lanjut?`,
    options: ['Opsi A (Pengecoh 1)', 'Opsi B (Jawaban Benar)', 'Opsi C (Pengecoh 2)', 'Opsi D (Pengecoh 3)'],
    correct: 1
  });
}

let questionsStr = JSON.stringify(newQuestions, null, 10);
// Substring array brackets since we include them in replace string
let tryoutInjection = 'questions: ' + questionsStr;

// Replace tryout final block
const tryoutFinalMatch = content.match(/final:\s*\{\s*title:\s*'Try Out UKMPPG Komprehensif',[\s\S]*?passingScore:\s*75,\s*questions:\s*\[[\s\S]*?\]\n      \}\n    \}\n  \}\n\};/);

if (tryoutFinalMatch) {
  let innerTryout = tryoutFinalMatch[0].replace(/questions:\s*\[[\s\S]*?\]/, tryoutInjection);
  content = content.replace(tryoutFinalMatch[0], innerTryout);
  console.log("Injected 120 questions into Tryout Final.");
}

fs.writeFileSync('js/data.js', content);
