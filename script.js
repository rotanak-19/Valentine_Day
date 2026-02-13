const messages = [
    "Noo why you clicked No? I thought we were friends😢",
    "aww come on, I just want to be your valentine. It’s not that hard, is it?🥺",
    "please, just click yes. I promise I won’t do anything bad to you😇",
    "I’m not asking you to marry me, just be my valentine for a day. That’s all I want🥲",
    "I'm gonna cry if you keep clicking No😭",
    "just say yes so we can go on a date...🥰",
    "Okay, I'll go find someone else if you don't click yes...😔",
    "Why are you like this? I thought we had something special...😞",
    "I'm gonna really be sad if you don't click yes...😢",
    "Ahhhh I can't take it anymore, just click yes already!😩"

];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}