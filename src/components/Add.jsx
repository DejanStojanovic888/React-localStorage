import { useState } from "react"

function Add({ users, setUsers }) {
    const [show, setShow] = useState(false)

    const [name, setName] = useState('')
    const [job, setJob] = useState('')
    const [bio, setBio] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        const newUser = {
            id: Math.random(),
            name,
            job,
            bio, 
            points: Math.floor(Math.random() * 10)  // kad dodamo novog korisnika onda mu dodajemo automatski i poene
        }
        setUsers([...users, newUser])  // mora ovako jer ne smijemo direktno menjati state
        localStorage.mainUsers = JSON.stringify([...users, newUser])  // ubacimo i u localStorage(kada resetujemo page opet nam ostaju podaci)

        setName('')
        setJob('')
        setBio('')

        setShow(false)
    }
  return (
    <>
    <button onClick={() => setShow(!show)}>
      {show ? 'Hide' : 'Add new user'}
    </button>
    {show && (
        <article>
        <form onSubmit={handleSubmit}>
            <input 
                type="text" 
                placeholder='name' 
                value={name}
                onChange={(e) => setName(e.target.value)}
            /><br />
            <input 
                type="text" 
                placeholder='job' 
                value={job}
                onChange={(e) => setJob(e.target.value)}
            /><br />
            <input 
                type="text" 
                placeholder='bio' 
                value={bio}
                onChange={(e) => setBio(e.target.value)}
            />
            <button type='submit'>Save</button>
        </form>
    </article>
    )}
    </>
  )
}

export default Add