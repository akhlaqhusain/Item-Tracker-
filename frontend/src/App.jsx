import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchItems = async () => {
    try {
      setError('');
      const res = await api.get('/api/items');
      setItems(res.data);
    } catch (err) {
      setError(
        'Could not reach the API. Is the backend running on port 5000?'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      setError('');
      await api.post('/api/items', {
        name: name.trim(),
        quantity: Number(quantity) || 0,
      });
      setName('');
      setQuantity('');
      fetchItems();
    } catch (err) {
      setError('Could not add the item. Check the backend logs.');
    }
  };

  const handleDelete = async (id) => {
    try {
      setError('');
      await api.delete(`/api/items/${id}`);
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError('Could not delete the item.');
    }
  };

  const totalQuantity = items.reduce(
    (sum, item) => sum + (item.quantity || 0),
    0
  );

  return (
    <div className="page">
      <div className="ledger">
        <h1 className="ledger__title">Item Tracker</h1>
        <p className="ledger__subtitle">
          Add items below.
        </p>

        <form className="item-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Item name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="number"
            min="0"
            placeholder="Qty"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
          <button type="submit">Add item</button>
        </form>

        {error && <p className="status status--error">{error}</p>}
        {loading && !error && <p className="status">Loading items...</p>}

        {!loading && !error && (
          <>
            <div className="ledger-header">
              <span>Item</span>
              <span style={{ textAlign: 'right' }}>Qty</span>
              <span></span>
            </div>

            {items.length === 0 ? (
              <p className="empty-state">
                No items yet. Add your first one above.
              </p>
            ) : (
              items.map((item) => (
                <div className="ledger-row" key={item._id}>
                  <span className="ledger-row__name">{item.name}</span>
                  <span className="ledger-row__qty">{item.quantity}</span>
                  <button
                    className="ledger-row__delete"
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </button>
                </div>
              ))
            )}

            <div className="ledger__footer">
              <span>{items.length} item(s)</span>
              <span>total qty: {totalQuantity}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
