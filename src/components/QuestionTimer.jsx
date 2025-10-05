import {useEffect, useState} from "react";

const FREQUENCY = 50; // ms

export default function QuestionTimer({timeout, onTimeout, mode}) {
    const [timeLeft, setTimeLeft] = useState(timeout);

    useEffect(() => {
        console.log(`Timer started for ${timeout} ms`);
        let timer = setTimeout(onTimeout, timeout);
        return () => clearTimeout(timer);
    }, [timeout, onTimeout])

    useEffect(() => {
        console.log('Setting interval');
        const timer = setInterval(() => {
            setTimeLeft((prev) => prev - FREQUENCY)
        }, FREQUENCY);

        return () => clearInterval(timer);
    }, [])

    return (
        <progress id="question-time" value={timeLeft} max={timeout} className={mode}></progress>
    )
}