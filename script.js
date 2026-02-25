const sourceText = document.getElementById('sourceText');
const translatedText = document.getElementById('translatedText');
const sourceCount = document.getElementById('sourceCount');
const fromLang = document.getElementById('fromLang');
const toLang = document.getElementById('toLang');
const swapBtn = document.getElementById('swapBtn');

const mockTranslate = (text, source, target) => {
  if (!text.trim()) {
    return '译文将显示在这里。';
  }

  return `【${source.toUpperCase()} → ${target.toUpperCase()}】\n${text}`;
};

const updateOutput = () => {
  sourceCount.textContent = `${sourceText.value.length} 字符`;
  translatedText.textContent = mockTranslate(sourceText.value, fromLang.value, toLang.value);
};

swapBtn.addEventListener('click', () => {
  const nextFrom = toLang.value;
  toLang.value = fromLang.value;
  fromLang.value = nextFrom;
  updateOutput();
});

[sourceText, fromLang, toLang].forEach((element) => {
  element.addEventListener('input', updateOutput);
  element.addEventListener('change', updateOutput);
});

updateOutput();
