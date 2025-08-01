// Typewriter effect for Axzora Pvt Ltd (letter by letter)
document.addEventListener('DOMContentLoaded', function () {
  const header = document.querySelector('.bubble-heading h1');
  if (!header) return;
  const text = header.textContent.trim();
  header.textContent = '';
  let i = 0;

  function typeLetter() {
    if (i < text.length) {
      header.textContent += text[i];
      i++;
      setTimeout(typeLetter, 90); // 90ms delay between letters
    }
  }

  typeLetter();
});
