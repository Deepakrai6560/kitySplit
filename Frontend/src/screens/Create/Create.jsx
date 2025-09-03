import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import NavBar from '../../components/Navbar/Navbar'
import "./Create.css"
import axios from "axios"

function Create() {
  const navigate = useNavigate()
  const [kittyName, setKittyName] = useState('')
  const [email, setEmail] = useState('')
  const [currency, setCurrency] = useState('INR')
  const [participants, setParticipants] = useState(['You'])

  const addParticipant = () => {
    setParticipants([...participants, ''])
  }

  const updateParticipant = (index, value) => {
    const arr = [...participants]
    arr[index] = value
    setParticipants(arr)
  }

  const removeParticipant = (index) => {
    setParticipants(participants.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post("http://localhost:5000/api/participants", {
        kittyName,
        email,
        currency,
        participants
      })

      // ✅ Save kittyId & participants in localStorage
      localStorage.setItem("kittyId", res.data._id)
      localStorage.setItem("participants", JSON.stringify(res.data.participants))

      alert('Kitty Created! 🚀')
      navigate("/expenses")
    } catch (err) {
      console.error(err)
      alert("Error creating kitty ❌")
    }
  }

  return (
    <>
      <NavBar />
      <div className="create-container">
        <section className="create-form-section">
          <h1>Create a New Kitty</h1>
          <form onSubmit={handleSubmit} className="create-form">

            <label>Kitty Name</label>
            <input required value={kittyName} onChange={e => setKittyName(e.target.value)} />

            <label>Email (Optional)</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} />

            <label>Home Currency</label>
            <select value={currency} onChange={e => setCurrency(e.target.value)}>
              {['INR','USD','EUR','GBP'].map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <label>Participants</label>
            {participants.map((p, i) => (
              <div key={i} className="participant-row">
                <input
                  value={p}
                  onChange={e => updateParticipant(i, e.target.value)}
                  placeholder={i === 0 ? 'You' : 'Name'}
                  disabled={i === 0}
                />
                {i !== 0 && <button type="button" onClick={() => removeParticipant(i)}>×</button>}
              </div>
            ))}
            <button type="button" onClick={addParticipant} className="add-person-btn">
              Add Participant
            </button>
            {participants.length > 10 && (
              <p className="upgrade-note">
                Only "Super Kitties" can have 10 or more people.
              </p>
            )}

            <button type="submit" className="create-btn">
              Create Kitty
            </button>
          </form>
        </section>
      </div>
    </>
  )
}

export default Create
