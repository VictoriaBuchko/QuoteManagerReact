export default function QuoteOfDay({ quotes }) {
  if (!quotes || quotes.length === 0) return null

  const index = new Date().getDate() % quotes.length
  const quote = quotes[index]

  return (
    <div className="quote-of-day">
      <p className="qod-label">Цитата дня</p>
      <p className="qod-text">"{quote.text}"</p>
      <p className="qod-author">- {quote.author}</p>
      <span className="qod-category">{quote.category}</span>
    </div>
  )
}