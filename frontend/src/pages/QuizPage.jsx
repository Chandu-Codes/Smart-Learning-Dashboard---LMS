import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Trophy, HelpCircle, ArrowRight, CheckCircle, XCircle } from 'lucide-react';

const QUIZ_QUESTIONS = {
    'HTML & CSS Basics': [
        {
            question: "Which HTML element is used for the largest heading?",
            options: ["<heading>", "<h6>", "<h1>", "<head>"],
            correct: 2
        },
        {
            question: "What does CSS stand for?",
            options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"],
            correct: 1
        },
        {
            question: "Which property is used to change the background color?",
            options: ["color", "bgcolor", "background-color", "cellspacing"],
            correct: 2
        }
    ],
    'JS Fundamentals': [
        {
            question: "Inside which HTML element do we put the JavaScript?",
            options: ["<js>", "<scripting>", "<script>", "<javascript>"],
            correct: 2
        },
        {
            question: "How do you write 'Hello World' in an alert box?",
            options: ["msgBox('Hello World');", "alertBox('Hello World');", "msg('Hello World');", "alert('Hello World');"],
            correct: 3
        },
        {
            question: "How do you create a function in JavaScript?",
            options: ["function myFunction()", "function:myFunction()", "function = myFunction()", "myFunction():function"],
            correct: 0
        }
    ],
    'Node.js & Express': [
        {
            question: "What is NPM?",
            options: ["Node Package Manager", "Node Project Manager", "New Package Manager", "None of the above"],
            correct: 0
        },
        {
            question: "Which of the following is not a core module of Node.js?",
            options: ["http", "fs", "path", "express"],
            correct: 3
        },
        {
            question: "In Express, what is the role of middleware?",
            options: ["To connect to database", "To execute code before the final route handler", "To compile CSS", "To manage frontend state"],
            correct: 1
        }
    ]
};

const QuizPage = () => {
    const { role, topic } = useParams();
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(0); // 0: Start, 1: Quiz, 2: Result
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [score, setScore] = useState(0);
    const [answers, setAnswers] = useState([]);

    const decodedTopic = decodeURIComponent(topic);
    const questions = QUIZ_QUESTIONS[decodedTopic] || [
        {
            question: `Welcome to the ${decodedTopic} Assessment!`,
            options: ["Easy", "Medium", "Hard", "I'm Ready"],
            correct: 3
        },
        {
            question: "What is the primary goal of this learning path?",
            options: ["To pass time", "To gain industry-level skills", "To collect certificates", "To learn for fun"],
            correct: 1
        }
    ];

    const currentQuestion = questions[currentQuestionIndex];

    const handleAnswer = () => {
        if (selectedOption === null) return;

        const isCorrect = selectedOption === currentQuestion.correct;
        if (isCorrect) setScore(prev => prev + 1);

        const newAnswers = [...answers, {
            question: currentQuestion.question,
            selected: selectedOption,
            correct: currentQuestion.correct,
            isCorrect
        }];
        setAnswers(newAnswers);

        if (currentQuestionIndex + 1 < questions.length) {
            setCurrentQuestionIndex(prev => prev + 1);
            setSelectedOption(null);
        } else {
            setCurrentStep(2);
        }
    };

    if (currentStep === 0) {
        return (
            <div className="quiz-container">
                <div className="quiz-card start-card">
                    <div className="quiz-icon-header">
                        <HelpCircle size={48} color="var(--accent-primary)" />
                    </div>
                    <h1>{decodedTopic} Quiz</h1>
                    <p>Test your knowledge for the <strong>{role}</strong> path. You'll face {questions.length} MCQ questions.</p>
                    <div className="quiz-info-grid">
                        <div className="info-item"><span>Questions</span><strong>{questions.length}</strong></div>
                        <div className="info-item"><span>Passing Score</span><strong>70%</strong></div>
                    </div>
                    <button className="btn btn-primary btn-lg" onClick={() => setCurrentStep(1)}>
                        Start Assessment <ArrowRight size={20} />
                    </button>
                </div>
            </div>
        );
    }

    if (currentStep === 2) {
        const percentage = (score / questions.length) * 100;
        const passed = percentage >= 70;

        return (
            <div className="quiz-container">
                <div className="quiz-card result-card">
                    <div className="quiz-icon-header">
                        {passed ? <CheckCircle size={64} color="var(--success)" /> : <XCircle size={64} color="var(--error)" />}
                    </div>
                    <h1>{passed ? 'Congratulations!' : 'Keep Practicing!'}</h1>
                    <p>You scored <strong>{percentage.toFixed(0)}%</strong> in the {decodedTopic} assessment.</p>

                    <div className="score-circle">
                        <span className="score-num">{score}</span>
                        <span className="score-total">/ {questions.length}</span>
                    </div>

                    <div className="result-stats">
                        <p>Role: <strong>{role}</strong></p>
                        <p>Status: <span style={{ color: passed ? 'var(--success)' : 'var(--error)' }}>{passed ? 'PASSED' : 'NOT PASSED'}</span></p>
                    </div>

                    <div className="result-actions">
                        <button className="btn btn-secondary" onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
                        {!passed && <button className="btn btn-primary" onClick={() => {
                            setCurrentStep(1);
                            setCurrentQuestionIndex(0);
                            setScore(0);
                            setAnswers([]);
                            setSelectedOption(null);
                        }}>Try Again</button>}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="quiz-container">
            <div className="quiz-progress-bar">
                <div className="progress-fill" style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}></div>
            </div>

            <div className="quiz-card question-card">
                <div className="question-header">
                    <span className="question-count">Question {currentQuestionIndex + 1} of {questions.length}</span>
                    <h3>{currentQuestion.question}</h3>
                </div>

                <div className="options-list">
                    {currentQuestion.options.map((option, idx) => (
                        <div
                            key={idx}
                            className={`option-item ${selectedOption === idx ? 'selected' : ''}`}
                            onClick={() => setSelectedOption(idx)}
                        >
                            <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                            <span className="option-text">{option}</span>
                        </div>
                    ))}
                </div>

                <button
                    className="btn btn-primary btn-lg quiz-next-btn"
                    disabled={selectedOption === null}
                    onClick={handleAnswer}
                >
                    {currentQuestionIndex + 1 === questions.length ? 'Submit Quiz' : 'Next Question'}
                </button>
            </div>
        </div>
    );
};

export default QuizPage;
