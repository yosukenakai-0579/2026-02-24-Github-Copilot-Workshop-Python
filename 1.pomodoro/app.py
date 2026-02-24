
from flask import Flask, render_template, request, jsonify, session
from datetime import datetime

app = Flask(__name__)
app.secret_key = 'pomodoro_secret_key'  # セッション用

app = Flask(__name__)


def get_today_key():
	return datetime.now().strftime('%Y-%m-%d')

@app.route('/')
def index():
	# 今日の進捗を取得
	today_key = get_today_key()
	progress = session.get('progress', {})
	today_data = progress.get(today_key, {'count': 0, 'focus': 0})
	return render_template('index.html', pomodoro_count=today_data['count'], focus_time=today_data['focus'])

@app.route('/progress', methods=['GET'])
def get_progress():
	today_key = get_today_key()
	progress = session.get('progress', {})
	today_data = progress.get(today_key, {'count': 0, 'focus': 0})
	return jsonify(today_data)

@app.route('/complete', methods=['POST'])
def complete_pomodoro():
	today_key = get_today_key()
	progress = session.get('progress', {})
	today_data = progress.get(today_key, {'count': 0, 'focus': 0})
	today_data['count'] += 1
	today_data['focus'] += 25  # 25分追加
	progress[today_key] = today_data
	session['progress'] = progress
	return jsonify(today_data)

if __name__ == '__main__':
	app.run(debug=True)
