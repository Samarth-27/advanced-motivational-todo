import React, { useState, useEffect } from 'react';
import { useApp } from '../contexts/AppContext';
import { FaPlay, FaPause, FaStop } from 'react-icons/fa';
import '../styles/PomodoroTimer.css';

const PomodoroTimer = () => {
  const { pomodoroActive, pomodoroTask, setPomodoroActive } = useApp();
  const [time, setTime] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState('work'); // work, break

  useEffect(() => {
    let interval;
    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime(prev => prev - 1);
      }, 1000);
    } else if (time === 0) {
      handleModeSwitch();
    }
    return () => clearInterval(interval);
  }, [isRunning, time]);

  const handleModeSwitch = () => {
    if (mode === 'work') {
      setMode('break');
      setTime(5 * 60);
    } else {
      setMode('work');
      setTime(25 * 60);
    }
    setIsRunning(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="pomodoro-timer">
      <h3>🍅 Pomodoro Timer</h3>
      {pomodoroTask && <p className="pomodoro-task">{pomodoroTask.title}</p>}
      <div className="timer-display">{formatTime(time)}</div>
      <div className="timer-mode">{mode === 'work' ? 'Work Time' : 'Break Time'}</div>
      <div className="timer-controls">
        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? <FaPause /> : <FaPlay />}
        </button>
        <button onClick={() => { setTime(25 * 60); setIsRunning(false); setMode('work'); }}>
          <FaStop />
        </button>
      </div>
    </div>
  );
};

export default PomodoroTimer;
