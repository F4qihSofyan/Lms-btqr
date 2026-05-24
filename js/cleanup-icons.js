const fs = require('fs');
const path = require('path');

const replacements = {
  '✅': '<i class="fas fa-check-circle"></i>',
  '❌': '<i class="fas fa-times-circle"></i>',
  '⏳': '<i class="fas fa-hourglass-half"></i>',
  '⏱️': '<i class="fas fa-clock"></i>',
  '🚀': '<i class="fas fa-play-circle"></i>',
  '🎯': '<i class="fas fa-bullseye"></i>',
  '📝': '<i class="fas fa-edit"></i>',
  '📚': '<i class="fas fa-book"></i>',
  '📋': '<i class="fas fa-vial"></i>',
  '🎉': '<i class="fas fa-check-circle"></i>',
  '😔': '<i class="fas fa-times-circle"></i>',
  '📜': '<i class="fas fa-scroll"></i>',
  '👋': '', // Remove waving hand
  '📖': '<i class="fas fa-book-open"></i>',
  '🏆': '<i class="fas fa-award"></i>',
  '📤': '<i class="fas fa-file-upload"></i>',
  '🔍': '<i class="fas fa-search"></i>',
  '🔔': '<i class="fas fa-bell"></i>',
  '👤': '<i class="fas fa-user"></i>',
  '🚪': '<i class="fas fa-sign-out-alt"></i>',
  '👁️': '<i class="fas fa-eye"></i>',
  '🙈': '<i class="fas fa-eye-slash"></i>',
  '🔲': '<i class="fas fa-th-large"></i>',
  '📺': '<i class="fas fa-tv"></i>',
  '📘': '<i class="fas fa-book"></i>',
  '⏱': '<i class="fas fa-clock"></i>'
};

const directory = 'd:\\kuliah\\LMS BTQR';
const files = fs.readdirSync(directory).filter(f => f.endsWith('.html') || f.endsWith('.js'));

files.forEach(file => {
  const filePath = path.join(directory, file);
  if (file === 'cleanup-icons.js') return;
  
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace emojis
  Object.keys(replacements).forEach(emoji => {
    const regex = new RegExp(emoji, 'g');
    content = content.replace(regex, replacements[emoji]);
  });
  
  // Fix the .textContent bug in quiz.html if we are in that file
  if (file === 'quiz.html') {
    content = content.replace("resultIcon').textContent =", "resultIcon').innerHTML =");
  }

  fs.writeFileSync(filePath, content);
  console.log(`Processed ${file}`);
});
