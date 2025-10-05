import {useRef} from "react";

export default function Answers({answers, selectedAnswer, answerStatus, onSelect}) {
    const shuffledAnswers = useRef();

    if (!shuffledAnswers.current) {
        shuffledAnswers.current = [...answers].sort(() => Math.random() - 0.5);
    }

    return (
        <ul id="answers">
            {shuffledAnswers.current.map((answer) => {
                let style = '';
                const isSelected = selectedAnswer === answer;
                if (isSelected) {
                    style = answerStatus
                }
                return (
                    <li key={answer} className="answer">
                        <button
                            onClick={() => onSelect(answer)}
                            className={style}
                            disabled={answerStatus !== ''}
                        >
                            {answer}
                        </button>
                    </li>
                )
            })}
        </ul>
    )
}