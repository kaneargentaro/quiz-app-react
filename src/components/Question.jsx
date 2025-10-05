import QuestionTimer from "./QuestionTimer.jsx";
import Answers from "./Answers.jsx";
import {useState} from "react";
import QUESTIONS from '../questions.js';

const QUESTION_TIMEOUT = 1000;

export default function Question({questionIndex, onTimeout, onSelect}) {

    const [answer, setAnswer] = useState({
        selectedAnswer: '', isCorrect: null,
    });

    let timeout = QUESTION_TIMEOUT;
    if (answer.selectedAnswer) {
        timeout = 1000
    }
    if (answer.isCorrect !== null) {
        timeout = 2000
    }

    function handleSelect(answer) {
        setAnswer({
            selectedAnswer: answer, isCorrect: null
        });

        setTimeout(() => {
            setAnswer({
                selectedAnswer: answer, isCorrect: answer === QUESTIONS[questionIndex].answers[0]
            });

            setTimeout(() => {
                onSelect(answer);
            }, 2000);
        }, 1000)
    }

    let answerStatus = '';
    if (answer.selectedAnswer && answer.isCorrect !== null) {
        answerStatus = answer.isCorrect ? 'correct' : 'wrong';
    } else if (answer.selectedAnswer) {
        answerStatus = 'selected';
    }

    return (<div id="question">
        <QuestionTimer key={timeout} timeout={timeout} onTimeout={answer.selectedAnswer === '' ? onTimeout : null}
                       mode={answerStatus === 'selected' ? 'answered' : answerStatus}/>
        <h2>{QUESTIONS[questionIndex].text}</h2>
        <Answers
            answers={QUESTIONS[questionIndex].answers}
            selectedAnswer={answer.selectedAnswer}
            answerStatus={answerStatus}
            onSelect={handleSelect}
        />
    </div>)
}