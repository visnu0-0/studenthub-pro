import { useState } from 'react'
import '../styles/Vault.css'

function Vault() {
  const [vaultItems, setVaultItems] = useState([
    { id: 1, title: '10th Marksheet', description: 'Secondary school certificate', icon: '📘' },
    { id: 2, title: '12th Marksheet', description: 'Higher secondary certificate', icon: '📗' },
    { id: 3, title: 'Community Certificate', description: 'Social category proof document', icon: '🪪' },
    { id: 4, title: 'Birth Certificate', description: 'Date of birth and identity proof', icon: '🧾' },
    { id: 5, title: 'Income Certificate', description: 'Family income proof document', icon: '💵' },
    { id: 6, title: 'Aadhar Card', description: 'Government-issued identity card', icon: '🆔' },
    { id: 7, title: 'College Admission Letter', description: 'Admission and enrollment proof', icon: '📜' },
    { id: 8, title: 'Internship Certificates', description: 'Future certificates earned during college', icon: '🏅' },
    { id: 9, title: 'Workshop Certificates', description: 'Technical workshop achievements', icon: '🎖️' },
    { id: 10, title: 'College Achievement Certificates', description: 'Sports, clubs, and event awards', icon: '🏆' },
  ])

  const [newItem, setNewItem] = useState({ title: '', description: '' })
  const [showAddForm, setShowAddForm] = useState(false)

  const handleAddItem = () => {
    if (newItem.title.trim() && newItem.description.trim()) {
      setVaultItems([...vaultItems, {
        id: Date.now(),
        title: newItem.title,
        description: newItem.description,
        icon: '📦'
      }])
      setNewItem({ title: '', description: '' })
      setShowAddForm(false)
    }
  }

  const handleDeleteItem = (id) => {
    setVaultItems(vaultItems.filter(item => item.id !== id))
  }

  return (
    <div className="vault-container">
      <div className="vault-particles">
        <div className="vault-particle"></div>
        <div className="vault-particle"></div>
        <div className="vault-particle"></div>
        <div className="vault-particle"></div>
      </div>
      <div className="vault-header">
        <h1>🔐 Secure Vault</h1>
        <p>Store your important and sensitive information securely</p>
      </div>

      <>
          <div className="vault-actions">
            <button onClick={() => setShowAddForm(!showAddForm)} className="btn btn-add">
              + Add Item
            </button>
          </div>

          {showAddForm && (
            <div className="add-item-form">
              <input
                type="text"
                value={newItem.title}
                onChange={(e) => setNewItem({...newItem, title: e.target.value})}
                placeholder="Item Title"
                className="input-field"
              />
              <textarea
                value={newItem.description}
                onChange={(e) => setNewItem({...newItem, description: e.target.value})}
                placeholder="Item Description"
                className="textarea-field"
                rows="3"
              />
              <div className="form-buttons">
                <button onClick={handleAddItem} className="btn btn-save">Save</button>
                <button onClick={() => setShowAddForm(false)} className="btn btn-cancel">Cancel</button>
              </div>
            </div>
          )}

          <div className="vault-items">
            {vaultItems.length > 0 ? (
              vaultItems.map(item => (
                <div key={item.id} className="vault-item">
                  <div className="item-icon">{item.icon}</div>
                  <div className="item-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteItem(item.id)}
                    className="btn-delete"
                  >
                    🗑️
                  </button>
                </div>
              ))
            ) : (
              <div className="empty-vault">
                <p>No items in vault. Add your first secure item!</p>
              </div>
            )}
          </div>
        </>
    </div>
  )
}

export default Vault
