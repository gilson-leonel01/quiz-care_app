const score = parseInt(localStorage.getItem('quizScore')) || 0;
const total = parseInt(localStorage.getItem('quizTotal')) || 1;
const percent = Math.round((score / total) * 100);

document.getElementById('scorePercent').textContent = `${percent}%`;

let feedback = "";

if (percent === 100) {
    feedback = "Excelente! Você acertou todas! 👏💪";
} else if (percent >= 95) {
    feedback = "Quase perfeito! Apenas um pequeno deslize! 😊";
} else if (percent >= 90) {
    feedback = "Muito bom! Você está quase lá! 💪";
} else if (percent >= 85) {
    feedback = "Bom trabalho! Continue se esforçando! 👍";
} else if (percent >= 80) {
    feedback = "Muito bem! Você está no caminho certo! 😊";
} else if (percent >= 75) {
    feedback = "Bom esforço! Um pouco mais de prática e você chega lá! 💪";
} else if (percent >= 70) {
    feedback = "Você foi bem, mas pode melhorar! 💡";
} else if (percent >= 65) {
    feedback = "Esforço mediano. Vamos revisar alguns pontos! 📚";
} else if (percent >= 60) {
    feedback = "Você está progredindo. Continue praticando! 🚀";
} else if (percent >= 55) {
    feedback = "Metade do caminho andado. Vamos melhorar! 💪";
} else if (percent >= 50) {
    feedback = "Você acertou metade! Vamos trabalhar para aumentar essa pontuação! 📚";
} else if (percent >= 45) {
    feedback = "Não desanime! Vamos revisar e tentar de novo! 🚀";
} else if (percent >= 40) {
    feedback = "Esforço é importante. Continue tentando! 💪";
} else if (percent >= 35) {
    feedback = "Você pode melhorar! Vamos estudar mais! 📚";
} else if (percent >= 30) {
    feedback = "Não se preocupe. Vamos revisar juntos! 🌟";
} else if (percent >= 25) {
    feedback = "Cada erro é uma oportunidade de aprender! 🚀";
} else if (percent >= 20) {
    feedback = "Vamos revisar e tentar de novo! 💪";
} else if (percent >= 15) {
    feedback = "Não desista! Vamos melhorar juntos! 🌟";
} else if (percent >= 10) {
    feedback = "Você está começando. Continue praticando! 📚";
} else if (percent >= 5) {
    feedback = "Quase lá! Vamos revisar e tentar de novo! 🚀";
} else {
    feedback = "Não se preocupe. Vamos começar do zero! 🌟";
}

document.getElementById('feedbackText').textContent = feedback;

localStorage.removeItem('quizScore');
localStorage.removeItem('quizTotal');