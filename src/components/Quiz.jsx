import {useCallback, useState} from "react";
import questions from '../questions.js'
import Question from "./Question";
import Summary from "./Summary";

export default function Quiz() {
    const [userAnswers, setUserAnswers] = useState([]);

    const handleSelectAnswer = useCallback((answer) => {
        setUserAnswers((prev) => [...prev, answer]);
    }, [])

    const handleTimeout = useCallback(() => {
        console.log('Time is up!');
        handleSelectAnswer(null);
    }, [handleSelectAnswer])

    const isQuizEnd = userAnswers.length === questions.length;
    if (isQuizEnd) {
       return <Summary userAnswers={userAnswers}/>
    }

    return (
        <div id="quiz">
            <Question
                key={userAnswers.length}
                questionIndex={userAnswers.length}
                onTimeout={handleTimeout}
                onSelect={handleSelectAnswer}
            />
        </div>

    )
}