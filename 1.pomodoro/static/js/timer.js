
let timer = 25 * 60; // 初期値: 25分
let timerInterval = null;
let isWork = true; // true:作業, false:休憩

function updateTimerDisplay() {
	const minutes = Math.floor(timer / 60);
	const seconds = timer % 60;
	document.getElementById('timer').textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
	document.getElementById('timer-label').textContent = isWork ? '作業中' : '休憩中';
}

function startTimer() {
	if (timerInterval) return;
	timerInterval = setInterval(() => {
		if (timer > 0) {
			timer--;
			updateTimerDisplay();
		} else {
			clearInterval(timerInterval);
			timerInterval = null;
			// タイマー終了時: 作業→休憩、休憩→作業に切り替え
			if (isWork) {
				// 作業完了時に進捗記録APIを呼ぶ
				fetch('/complete', {method: 'POST'})
					.then(res => res.json())
					.then(data => {
						document.getElementById('pomodoro-count').textContent = data.count;
						document.getElementById('focus-time').textContent = `${Math.floor(data.focus / 60)}時間${('0' + (data.focus % 60)).slice(-2)}分`;
					});
				isWork = false;
				timer = 5 * 60; // 休憩5分
			} else {
				isWork = true;
				timer = 25 * 60; // 作業25分
			}
			updateTimerDisplay();
		}
	}, 1000);
}

function stopTimer() {
	clearInterval(timerInterval);
	timerInterval = null;
}

function resetTimer() {
	clearInterval(timerInterval);
	timerInterval = null;
	isWork = true;
	timer = 25 * 60;
	updateTimerDisplay();
}

document.getElementById('start-btn').addEventListener('click', startTimer);
document.getElementById('stop-btn').addEventListener('click', stopTimer);
document.getElementById('reset-btn').addEventListener('click', resetTimer);

window.onload = updateTimerDisplay;
