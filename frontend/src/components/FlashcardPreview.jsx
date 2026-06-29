function FlashcardPreview({ cards }) {
  if (!cards || cards.length === 0) {
    return null
  }

  return (
    <div className="cards-grid">
      {cards.map((card, index) => (
        <article className="flashcard" key={`${card.question}-${index}`}>
          <p className="flashcard__label">Question</p>
          <h3 className="flashcard__title">{card.question}</h3>
          <p className="flashcard__label flashcard__label--answer">Answer</p>
          <p className="flashcard__answer">{card.answer}</p>
        </article>
      ))}
    </div>
  )
}

export default FlashcardPreview
