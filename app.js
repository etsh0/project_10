const wordCount = document.querySelector('.word-count')
const charCount = document.querySelector('.char-count')
const sentenceCount = document.querySelector('.sentence-count')
const paragraphCount = document.querySelector('.paragraph-count')
const inputText = document.getElementById('input-text')

inputText.addEventListener('input' , () => {

    let text = inputText.value.trim()

    charCount.textContent = text.replace(/\s+/g,"").length;

    wordCount.textContent = text.split(/\s+/).filter((item) => item).length

    sentenceCount.textContent = text.split(/[.!?]/).filter((item) => item).length

    paragraphCount.textContent = text.split(/\n\s*\n/).filter(p => p.trim()).length;
})