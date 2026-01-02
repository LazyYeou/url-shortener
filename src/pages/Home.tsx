import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const [itemId, setItemId] = useState('')
  const navigate = useNavigate()

  const handleSearch = () => {
    if (itemId) {
      navigate(`/items/${itemId}`)
    }
  }

  return (
    <div className="card">
      <h2>Welcome to Item Fetcher 1</h2>
      <p>Enter an ID below to fetch details from the backend.</p>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', margin: '20px 0' }}>
        <input 
          type="number" 
          placeholder="Enter ID (e.g., 55)"
          value={itemId}
          onChange={(e) => setItemId(e.target.value)}
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button onClick={handleSearch}>
          Go to Item
        </button>
      </div>
    </div>
  )
}
