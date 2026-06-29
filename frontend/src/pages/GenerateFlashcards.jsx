import { useState } from 'react'
import FlashcardPreview from '../components/FlashcardPreview.jsx'
import { incrementAiGenerations, saveGeneratedFlashcards } from '../utils/auth.js'

const sampleCards = [
  {
    question: 'What is photosynthesis?',
    answer:
      'Photosynthesis is the process by which plants make food using sunlight, water, and carbon dioxide.',
  },
]

function buildDummyFlashcards(notes, count, difficulty) {
  const lines = notes
    .split(/[\n.]+/)
    .map((line) => line.trim())
    .filter(Boolean)

  const topic = lines[0] || 'your notes'
  const detail = lines[1] || lines[0] || 'an important concept from your notes'

  return Array.from({ length: count }, (_, index) => {
    const number = index + 1

    if (index === 0 && !notes.trim()) {
      return sampleCards[0]
    }

    if (number % 3 === 1) {
      return {
        question: `What is the main idea of ${topic}?`,
        answer: `The main idea is to remember the core concept: ${topic}.`,
      }
    }

    if (number % 3 === 2) {
      return {
        question: `What is one important detail about ${topic}?`,
        answer: `A useful detail is: ${detail}.`,
      }
    }

    return {
      question: `How would you explain ${topic} at ${difficulty.toLowerCase()} level?`,
      answer: `Explain it in simple words using the note: ${detail}.`,
    }
  })
}

function GenerateFlashcards() {
  const [notes, setNotes] = useState('')
  const [count, setCount] = useState(3)
  const [difficulty, setDifficulty] = useState('Easy')
  const [generatedCards, setGeneratedCards] = useState([])
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleGenerate = (event) => {
    event.preventDefault()
    setError('')
    setMessage('')

    if (!notes.trim()) {
      setError('Please paste your notes before generating flashcards.')
      return
    }

    const safeCount = Number(count)

    if (!safeCount || safeCount < 1) {
      setError('Please choose at least 1 flashcard.')
      return
    }

    const cards = buildDummyFlashcards(notes, safeCount, difficulty)

    // Store the generated cards locally so the dashboard can show a simple count.
    saveGeneratedFlashcards(cards)
    incrementAiGenerations()
    setGeneratedCards(cards)
    setMessage('Dummy flashcards generated successfully.')
  }

  return (
    <section className="form-shell">
      <div className="auth-card">
        <h1>Generate Flashcards</h1>
        <p className="muted-text">
          This is a local demo only. No AI API is called yet.
        </p>

        {error ? <div className="alert alert--error">{error}</div> : null}
        {message ? <div className="alert alert--success">{message}</div> : null}

        <form onSubmit={handleGenerate} className="form">
          <div className="form-group">
            <label htmlFor="notes">Paste your notes here</label>
            <textarea
              id="notes"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Paste notes, definitions, or class material here"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="count">Number of flashcards</label>
              <input
                id="count"
                type="number"
                min="1"
                max="20"
                value={count}
                onChange={(event) => setCount(event.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="difficulty">Difficulty</label>
              <select
                id="difficulty"
                value={difficulty}
                onChange={(event) => setDifficulty(event.target.value)}
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <button type="submit" className="primary-btn primary-btn--full">
            Generate Flashcards
          </button>
        </form>
      </div>

      <div className="panel">
        <h2>Preview</h2>
        <p className="muted-text">Generated question-answer cards appear here.</p>
        <FlashcardPreview cards={generatedCards} />
      </div>
    </section>
  )
}

export default GenerateFlashcards
