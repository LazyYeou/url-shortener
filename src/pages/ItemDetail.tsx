import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function ItemDetail() {
  const { id } = useParams()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetch(`/api/items/${id}`)
      .then(res => res.json())
      .then(result => {
        setData(result)
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [id])

  if (loading) return <p>Loading item {id}...</p>
  
  return (
    <div className="card">
      <div style={{ textAlign: 'left', background: '#2a2a2a', padding: '20px', borderRadius: '8px', minWidth: '300px' }}>
        <h3 style={{ marginTop: 0 }}>Item Card</h3>
        <hr style={{ borderColor: '#444' }} />
        <p><strong>URL Route:</strong> <code style={{ color: '#646cff' }}>/items/{id}</code></p>
        <p><strong>Backend ID:</strong> {data?.item_id}</p>
        <p><strong>Message:</strong> {data?.message}</p>
      </div>
      <br />
      <Link to="/">
        <button>Back to Home</button>
      </Link>
    </div>
  )
}
