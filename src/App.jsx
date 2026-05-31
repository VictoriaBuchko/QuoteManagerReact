import { useState } from 'react'
import QuoteForm from './components/QuoteForm'
import QuoteList from './components/QuoteList'
import QuoteOfDay from './components/QuoteOfDay'
import './App.css'

export default function App() {
  const [quotes, setQuotes] = useState([])

  return (
    <div className="page">
      <h1 className="title">Менеджер цитат</h1>
      <QuoteOfDay quotes={quotes} />
      <QuoteForm />
      <QuoteList onDataLoaded={setQuotes} />
    </div>
  )
}