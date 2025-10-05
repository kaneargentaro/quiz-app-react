import quizCompleteIcon from "../assets/quiz-complete.png";
import QUESTIONS from '../questions.js'

export default function Summary({userAnswers}) {
    const numberOfQuestions = userAnswers.length
    let skippedAnswers = 0;
    let correctAnswers = 0;
    let incorrectAnswers = 0;

    const results = userAnswers.map((userAnswer, index) => {
        let question = QUESTIONS[index];
        let status = ''
        if (userAnswer === null) {
            status = 'skipped'
            skippedAnswers += 1;
        } else if (question.answers[0] === userAnswer) {
            status = 'correct'
            correctAnswers += 1;
        } else {
            status = 'incorrect'
            incorrectAnswers += 1;
        }
        return {
            id: question.id,
            question: question.text,
            answer: question.answer,
            userAnswer: userAnswer,
            status: status
        }
    })

    const skippedPercentage = Math.round((skippedAnswers / numberOfQuestions) * 100)
    const correctPercentage = Math.round((correctAnswers / numberOfQuestions) * 100)
    const incorrectPercentage = Math.round((incorrectAnswers / numberOfQuestions) * 100)

    return (
        <div id="summary">
            <img src={quizCompleteIcon} alt="Quiz Completed"/>
            <h2>Quiz Completed</h2>
            <div id='summary-stats'>
                <p>
                    <span className="number">{skippedPercentage}%</span>
                    <span className="text">skipped</span>
                </p>
                <p>
                    <span className="number">{correctPercentage}%</span>
                    <span className="text">answered correctly</span>
                </p>
                <p>
                    <span className="number">{incorrectPercentage}%</span>
                    <span className="text">answered incorrectly</span>
                </p>
            </div>
            <ol>
                {results.map((result) => {
                    let cssClass = 'user-answer'
                    if (result.status === 'skipped') {
                        cssClass += ' skipped'
                    } else if (result.status === 'correct') {
                        cssClass += ' correct'
                    } else {
                        cssClass += ' wrong'
                    }
                    return (
                        <li key={result.id}>
                            <h3>{result.id}</h3>
                            <p className="question">{result.question}</p>
                            <p className={cssClass}>{result.userAnswer ?? 'Skipped'}</p>
                        </li>
                    )
                })}
            </ol>
        </div>

    )
}