export interface StopwatchProps {
    time: number;
    isrunning: boolean;
    handleStart: () => void;
    handleStop: () => void;
    handleReset: () => void;
    handleTime: (time: number) => string;
}