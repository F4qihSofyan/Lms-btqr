const fs = require('fs');

let content = fs.readFileSync('js/data.js', 'utf8');

const match = content.match(/questions:\s*\[([\s\S]*?)\]\s*\n\s*\}/);

if (match) {
  // Removed 'Pedagogik' from the array per user request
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
  questionsStr = questionsStr.substring(11, questionsStr.length - 11);
  
  let newContent = content.replace(match[1], questionsStr);
  fs.writeFileSync('js/data.js', newContent);
  console.log('Successfully expanded to 120 questions without pedagogik.');
} else {
  console.log('Could not find questions block in data.js');
}
