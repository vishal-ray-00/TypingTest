let paragraphChoices=["The Colosseum in Rome, built nearly two thousand years ago, is one of the greatest works of Roman architecture and engineering. This massive amphitheater hosted gladiator battles, public spectacles, and cultural events, symbolizing the grandeur and entertainment culture of the ancient Roman Empire.","The Great Wall of China stretches across mountains, deserts, and plains, covering thousands of miles. Originally built to protect territories from invasions, it stands as a testament to human perseverance and organization, weaving history, culture, and architectural genius into a single monumental structure admired worldwide.","Machu Picchu, the Incan citadel nestled high in the Andes Mountains of Peru, is a wonder of ancient craftsmanship. Built without mortar, its stones fit perfectly together, surviving centuries of earthquakes and harsh weather. Today, it remains a symbol of the ingenuity and resilience of the Incan civilization.","The Taj Mahal in Agra, India, built by Emperor Shah Jahan in memory of his wife Mumtaz Mahal, is renowned as a masterpiece of Mughal architecture. With its white marble dome, intricate carvings, and surrounding gardens, it is celebrated globally as a monument of love and devotion.","Stonehenge, the prehistoric monument in England, continues to fascinate archaeologists and visitors alike. Comprising massive standing stones arranged in a circular layout, it is believed to have been used for ceremonial or astronomical purposes. Its true origin and purpose remain one of history’s most intriguing mysteries."];

let paraIndex=Math.floor(Math.random()*paragraphChoices.length);
let rawParagraph=paragraphChoices[paraIndex];

let cleanedParagraph = rawParagraph.replace(/[.,'"]/g, "");
console.log(cleanedParagraph);

const textDisplay = document.getElementById("text-to-type");
const timer = document.getElementById("time");
const wpmDisplay=document.querySelector(".wpm p");
const accuracyDisplay=document.querySelector(".accuracy p");
const errorDisplay=document.querySelector(".error p");
const charDisplay=document.querySelector(".characters p");
const resetBtn=document.getElementById("restart");

function renderParagraph(paragraph) {
    textDisplay.innerHTML = "";
    paragraph.split("").forEach(char => {
        const span = document.createElement("span");
        span.innerText = char;
        span.classList.add("pending");
        textDisplay.appendChild(span);
    });
}

renderParagraph(cleanedParagraph);

let index = 0;
let timeleft=30;
let timerId=null;
let started=false;
let charCnt=0;
let wrongCharcnt=0;
let gameOver = false;

document.addEventListener("keydown", (e) => {
    if(gameOver) return;

    if(e.key.length!==1){
        return;
    }
    if (e.key === " ") {
        e.preventDefault();
    }
    const spans = textDisplay.querySelectorAll("span");
    if(!started){
        started=true;
        startTimer();
    }
    if (index < spans.length) {
        if (e.key === spans[index].innerText) {
            spans[index].classList.remove("pending", "wrong");
            spans[index].classList.add("correct");
            charCnt++;
        }
        else if (e.key.length === 1) {
            spans[index].classList.remove("pending", "correct");
            spans[index].classList.add("wrong");
            wrongCharcnt++;
        }
        index++;
    }
});

function startTimer(){
    timerId=setInterval(()=>{
        timeleft--;
        timer.innerText=timeleft;

        if(timeleft<=0){
            clearInterval(timerId);
            gameOver=true;
            wpm(charCnt);
            accuracy(charCnt,wrongCharcnt);
            error(wrongCharcnt);
            characters(charCnt);
        }
    },1000);
}

function wpm(charCnt){
    let wordCnt=charCnt/5;
    let wpm=wordCnt/0.5;
    wpmDisplay.innerText=wpm;
}

function accuracy(charCnt,wrongCharcnt){
    let accuracy=100-(wrongCharcnt/charCnt)*100;
    accuracy=Math.floor(accuracy);
    accuracyDisplay.innerText=accuracy+"%";
}

function error(wrongCharcnt){
    errorDisplay.innerText=wrongCharcnt;
}

function characters(charCnt){
    charDisplay.innerText=charCnt;
}

resetBtn.addEventListener("click",()=>{
    location.reload();
})