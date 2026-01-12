import type { StopwatchProps } from '../Typescript/Interface/interface'

const UI = ({ time, isrunning, handleStart, handleStop, handleReset, handleTime }: StopwatchProps) => {
  return (
    <div className='flex justify-center items-center min-h-screen'>
      <div className='bg-blue-200 p-6 rounded-xl shadow-lg w-80 text-center'>
        <div className='mb-10'>
        <h1 className='text-2xl font-bold text-gray-800'>STOPWATCH</h1>
        </div>
        <div className='flex justify-between text-[10px] mr-10 ml-12 text-gray-500 mb-0'>
          <h6>HOURS</h6>
          <h6>MINUTES</h6>
          <h6>SECONDS</h6>
        </div>
       <div className='mb-6'><h3 className='text-3xl font-semibold tracking-widest'>{handleTime(time)}</h3></div>
       <div className='flex gap-3 '>
       <button onClick={handleStart} disabled={isrunning} className='flex-1 bg-red-500 text-white py-1 px-2 rounded-lg disabled:opacity-50'>Start</button>
       <button onClick={handleStop} disabled={!isrunning} className='flex-1 bg-red-500 text-white py-1 px-2 rounded-lg disabled:opacity-100'>Stop</button>
        <button onClick={handleReset} className='flex-1 bg-red-500 text-white py-1 px-2 rounded-lg disabled:opacity-50'>Reset</button>
        </div>
        </div></div>
  )
}

export default UI