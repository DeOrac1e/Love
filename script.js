const noButton = document.querySelector('.no-button');
const yesButton = document.querySelector('.yes-button');

const noTexts = ['No', 'They no born you well', 'press am again if e sure for you?', 'oya abeg na!', 'Please na'];
const yesTexts = ['Yes', 'I love you too', 'You are my everything', 'Forever and always', 'My heart belongs to you'];

let noClickCount = 0;
let yesClickCount = 0;

noButton.addEventListener('click', () => {
    noButton.textContent = noTexts[noClickCount % noTexts.length];
    noClickCount++;
});

yesButton.addEventListener('click', () => {
    yesButton.textContent = yesTexts[yesClickCount % yesTexts.length];
    yesClickCount++;
});