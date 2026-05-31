import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'

async function addQuote(newQuote) {
  const res = await axios.post('http://localhost:3001/quotes', newQuote)
  return res.data
}

export default function QuoteForm() {
  const queryClient = useQueryClient()
  const [text, setText] = useState('')
  const [author, setAuthor] = useState('')
  const [category, setCategory] = useState('')

  const mutation = useMutation({
    mutationFn: addQuote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quotes'] })
      setText('')
      setAuthor('')
      setCategory('')
    },
  })

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim() || !author.trim() || !category.trim()) return
    mutation.mutate({ text, author, category })
  }

  return (
    <form className="quote-form" onSubmit={handleSubmit}>
      <h2 className="form-title">Додати цитату</h2>
      <input
        className="input"
        placeholder="Текст цитати"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <input
        className="input"
        placeholder="Автор"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <input
        className="input"
        placeholder="Категорія"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <button className="btn" type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? 'Додаємо...' : 'Додати'}
      </button>
      {mutation.isError && (
        <p className="error">Помилка: {mutation.error.message}</p>
      )}
    </form>
  )
}