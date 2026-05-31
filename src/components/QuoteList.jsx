import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import axios from 'axios'

async function fetchQuotes() {
  const res = await axios.get('http://localhost:3001/quotes')
  return res.data
}

async function removeQuote(id) {
  await axios.delete(`http://localhost:3001/quotes/${id}`)
  return id
}

export default function QuoteList({ onDataLoaded }) {
  const queryClient = useQueryClient()
  const [filter, setFilter] = useState('all')

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['quotes'],
    queryFn: fetchQuotes,
    onSuccess: (data) => onDataLoaded?.(data),
  })

  const deleteMutation = useMutation({
    mutationFn: removeQuote,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['quotes'] }),
  })

  if (isLoading) return <p className="status-text">Завантаження...</p>
  if (isError) return <p className="status-text error">Помилка: {error.message}</p>

  const categories = ['all', ...new Set(data.map((q) => q.category))]
  const filtered = filter === 'all' ? data : data.filter((q) => q.category === filter)

  if (onDataLoaded && data) onDataLoaded(data)

  return (
    <div className="quote-list">
      <div className="filter-bar">
        <span className="filter-label">Фільтр:</span>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? 'filter-btn--active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat === 'all' ? 'Всі' : cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="status-text">Цитат у цій категорії немає.</p>
      )}

      {filtered.map((quote) => (
        <div key={quote.id} className="quote-card">
          <p className="quote-text">"{quote.text}"</p>
          <p className="quote-author">- {quote.author}</p>
          <div className="quote-footer">
            <span className="quote-category">{quote.category}</span>
            <button
              className="btn btn--danger"
              onClick={() => deleteMutation.mutate(quote.id)}
              disabled={deleteMutation.isPending}
            >
              Видалити
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}