let score = 0;
let plusBtn = document.getElementById('plusBtn');
let minusBtn = document.getElementById('minusBtn');
let defaultScale = 1;

const messages = [
    "Ôi không! Hãy chọn +1 đi nha 😘💖",
    "Không được đâu! Chỉ có +1 thôi 💕",
    "Nhấn -1 sao được, nhấn +1 đi nhé 😍",
    "Trái tim mình chỉ thích +1 thôi! 💖",
    "Nhớ nhé, -1 là không được đâu 😝💓",
    "Anh Khoa đã nói là không ấn được rồi mà!!!!"
];

let msgIndex = 0;

function login() {
    const pwd = document.getElementById('password').value;
    if(pwd === "khoadeptrai") {
        document.getElementById('loginDiv').style.display = 'none';
        document.getElementById('quizDiv').style.display = 'block';
    } else {
        document.getElementById('loginMsg').innerText = "Sai mật khẩu! Nhập lại đi 😘";
    }
}

function addScore() {
    score += 1;
    document.getElementById('message').innerText = `Bạn đã chọn +1! Điểm hiện tại: ${score} 💖`;

    plusBtn.style.transform = `scale(${defaultScale})`;
    minusBtn.style.transform = `scale(${defaultScale})`;

    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    document.getElementById('popSound').play();

    createHearts(5);
}

function wrongScore() {
    document.getElementById('message').innerText = messages[msgIndex];
    msgIndex = (msgIndex + 1) % messages.length;

    let currentScale = getComputedStyle(plusBtn).transform.match(/matrix.*\((.+)\)/);
    let scale = currentScale ? parseFloat(currentScale[1].split(',')[0]) + 0.1 : defaultScale + 0.1;
    plusBtn.style.transform = `scale(${scale})`;
}

function createHearts(count) {
    for(let i=0; i<count; i++){
        let heart = document.createElement('span');
        heart.classList.add('heart');
        heart.innerText = '💖';
        heart.style.left = Math.random()*100 + '%';
        heart.style.fontSize = (Math.random()*20 + 15) + 'px';
        document.body.appendChild(heart);
        setTimeout(() => { heart.remove(); }, 1000);
    }
}
