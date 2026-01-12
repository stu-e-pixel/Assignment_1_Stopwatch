import { useState, useRef } from 'react'
import './App.css'
import UI from './Components/UI';

function App() {
const [time,setTime]=useState(0);
const [isrunning,setIsRunning]=useState(false)
const intervalRef=useRef<number | undefined>(undefined);

const handleStart=()=>{
  if(!isrunning){
    setIsRunning(true);
    intervalRef.current=setInterval(()=>{
      setTime((perv)=>perv+1)
    },10)}
}
const handleStop=()=>{
  clearInterval(intervalRef.current);
  setIsRunning(false);
}
const handleReset=()=>{
  clearInterval(intervalRef.current);
  setIsRunning(false);
  setTime(0);
}
const handleTime=(time:number)=>{
  const minites=Math.floor(time/6000);
  const seconds =Math.floor((time%6000)/100);
  const miliseconds=((time%100)/10);
  return `
  ${minites.toString().padStart(2,'0')} :
  ${seconds.toString().padStart(2,'0')} :
  ${miliseconds.toString().padStart(2,'0')}
  `;
}

  return (
    <>
    <UI time={time} isrunning={isrunning} handleStart={handleStart} handleStop={handleStop} handleReset={handleReset} handleTime={handleTime}/>
    </>
  )
}

export default App
