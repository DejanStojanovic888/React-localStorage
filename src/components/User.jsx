import { useState } from "react"

function User({ user, changePoints, active }) {
    const [showBio, setShowBio] = useState(false)
    const handlePoints = () => {
      changePoints(user.id)  // prosledjujemo id
    }
  return (
    <article className={`user ${active ? 'zuti-border' : ''}`}>
        <nav>
            <h3>Name = {user.name}</h3>
            <button onClick={handlePoints}>{user.points} points</button>
        </nav>
      <button onClick={() => setShowBio(!showBio)}>
        {showBio ? 'Hide bio' : 'Show bio'}
      </button>
      {showBio && (
        <p>{user.bio}</p>
      )}
    </article>
  )
}

export default User