import React, { useState, useEffect } from 'react';
import NavBar from './NavBar';
import SectionGauche from './SectionGauche';

const Pomodoro = () => {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    let intervalId;
    if (timerRunning && (hours > 0 || minutes > 0 || seconds > 0)) {
      intervalId = setInterval(() => {
        if (hours === 0 && minutes === 0 && seconds === 0) {
          clearInterval(intervalId);
          setTimerRunning(false); // Arrêter le timer une fois que le temps est écoulé
        } else {
          let newHours = hours;
          let newMinutes = minutes;
          let newSeconds = seconds;

          if (newMinutes === 0 && newSeconds === 0) {
            newHours -= 1;
            newMinutes = 59;
          } else if (newSeconds === 0) {
            newMinutes -= 1;
            newSeconds = 59;
          } else {
            newSeconds -= 1;
          }

          setHours(newHours);
          setMinutes(newMinutes);
          setSeconds(newSeconds);
        }
      }, 1000);
    }

    return () => clearInterval(intervalId);
  }, [timerRunning, hours, minutes, seconds]);

  useEffect(() => {
    if (hours === 0 && minutes === 0 && seconds === 0) {
      setTimerRunning(false);
    }
  }, [hours, minutes, seconds]);

  const startTimer = () => {
    setTimerRunning(true);
  };

  const pauseTimer = () => {
    setTimerRunning(false);
  };

  const resetTimer = () => {
    setHours(0);
    setMinutes(25);
    setSeconds(0);
    setTimerRunning(false);
  };

  const handleChangeHours = (e) => {
    const newHours = parseInt(e.target.value);
    setHours(newHours);
  };

  const handleChangeMinutes = (e) => {
    const newMinutes = parseInt(e.target.value);
    setMinutes(newMinutes);
  };

  const handleChangeSeconds = (e) => {
    const newSeconds = parseInt(e.target.value);
    setSeconds(newSeconds);
  };

  return (
    <div>
      <NavBar />
      <div className='flex justify-center'>
        <div className='top-0 bg-divleft hidden lg:flex section-gauche min-h-screen w-[20%]'>
          <SectionGauche />
        </div>
        
        <div className='p-8 lg:w-[80%] w-full'>
          <div className='p-8 flex flex-col gap-y-10  justify-center items-center text-sm md:text-base'>
            
            <h1 className='text-2xl font-bold'>Minuterie Pomodoro</h1>
            <div className='inline-flex md:gap-x-4  gap-x-2 items-center'>
              <input type="number" value={hours} min="0" onChange={handleChangeHours} className='font-bold bg-navcolor md:w-16 w-10 py-2 rounded-md text-center' disabled={timerRunning} />
              <span className=' font-bold'> hours </span>
              <input type="number" value={minutes} min="0" max="59" onChange={handleChangeMinutes} className='font-bold bg-navcolor md:w-16 w-10 py-2 rounded-md text-center ' disabled={timerRunning} />
              <span className=' font-bold'> minutes </span>
              <input type="number" value={seconds} min="0" max="59" onChange={handleChangeSeconds} className='font-bold bg-navcolor md:w-16 w-10 py-2 rounded-md text-center ' disabled={timerRunning} />
              <span className=' font-bold'> seconds </span>
            </div>
            <div className='space-x-20 font-semibold'>
              {!timerRunning ? (
                <button onClick={startTimer} className='bg-green-500 px-4 py-2 rounded-md'>Start</button>
              ) : (
                <button onClick={pauseTimer} className='bg-yellow-500 px-4 py-2 rounded-md'>{(hours === 0 && minutes === 0 && seconds === 0) ? 'Start' : 'Pause'}</button>
              )}
              <button onClick={resetTimer} className='bg-red-500 px-4 py-2 rounded-md'>Reset</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pomodoro;
