let exerciseTotal = 0;
let waterTotal = 0;
let sleepTotal = 0;

const exerciseTarget = 60; // target in minutes
const waterTarget = 8; // target in cups
const sleepTarget = 8; // target in hours

function addExercise() {
    const exerciseInput = document.getElementById('exercise-input').value;
    exerciseTotal += parseInt(exerciseInput);
    document.getElementById('exercise-total').textContent = `Total: ${exerciseTotal} minutes`;
    updateProgress();
}

function clearExercise() {
    exerciseTotal = 0;
    document.getElementById('exercise-total').textContent = `Total: ${exerciseTotal} minutes`;
    updateProgress();
}

function addWater() {
    const waterInput = document.getElementById('water-input').value;
    waterTotal += parseInt(waterInput);
    document.getElementById('water-total').textContent = `Total: ${waterTotal} cups`;
    updateProgress();
}

function clearWater() {
    waterTotal = 0;
    document.getElementById('water-total').textContent = `Total: ${waterTotal} cups`;
    updateProgress();
}

function addSleep() {
    const sleepInput = document.getElementById('sleep-input').value;
    sleepTotal += parseInt(sleepInput);
    document.getElementById('sleep-total').textContent = `Total: ${sleepTotal} hours`;
    updateProgress();
}

function clearSleep() {
    sleepTotal = 0;
    document.getElementById('sleep-total').textContent = `Total: ${sleepTotal} hours`;
    updateProgress();
}

function updateProgress() {
    const exerciseProgress = (exerciseTotal / exerciseTarget) * 100;
    const waterProgress = (waterTotal / waterTarget) * 100;
    const sleepProgress = (sleepTotal / sleepTarget) * 100;
    
    const overallProgress = Math.min(100, (exerciseProgress + waterProgress + sleepProgress) / 3).toFixed(2);
    
    document.getElementById('progress-result').textContent = `Progress: ${overallProgress}%`;
}
