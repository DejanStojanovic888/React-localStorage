import { useState } from 'react'
import fakeData from './assets/fakeData'
import UsersList from './components/UsersList'
import Add from './components/Add'

function App() {
  const [users, setUsers] = useState(() => {  // pocetna vrednost je f-ja
    const localUsers = localStorage.mainUsers  // localStorage je objekat {}
    if(localUsers) {
      return JSON.parse(localUsers)
    }
    return []
  })  // na pocetku je ovde bilo fakeData
  const [age, setAge] = useState(0)

    // const updateAge = () => {
    //   setAge(age + 1)  // 0 + 1 = 1
    //   setAge(age + 1)  // 0 + 1 = 1
    //   setAge(age + 1)  // tek ovde, na kraju koda, se azurira useState(sa poslednjom vrednoscu) ali samo jednom(sve ostalo uzima pocetnu vrednost 0 i sabira sa 1)
    // }

  //Pravilno: 
  const updateAge = () => {
    setAge(prev => prev + 1)  // 0 + 1 = 1
    setAge(prev => prev + 1)  // 1 + 1 = 2
    setAge(prev => prev + 1)  // 2 + 1 = 3  Ovde, na kraju block-a, se azurira useState (sa poslednjom vrednoscu koja je 3)
  }

  const changePoints = (id) => {
    setUsers(users.map(u => {
      if(u.id === id) {
        localStorage.mainUsers = JSON.stringify(users.map(u => {
          if(u.id === id) {
            return { ...u, points: u.points + 1}
          } else {
            return u
          }
        }))
        return { ...u, points: u.points + 1}
      } else {
        return u
      }
    }))

  }
  return (
    <div className='container'>
      <button onClick={updateAge}>{age}</button>
      <h1>Users List</h1>
      <Add users={users} setUsers={setUsers}/>
      <article>
        <UsersList users={users} changePoints={changePoints}/>
      </article>
      
    </div>
  )
}

export default App