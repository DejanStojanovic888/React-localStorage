import User from "./User"
function UsersList({ users, changePoints }) {
  const filteredUsers = [...users].sort((a, b) => b.points - a.points) // sort je destruktivna metoda
  return (
    <article>
        {filteredUsers.map((u, index) => (
            <User active={index === 0} user={u} key={u.id} changePoints={changePoints}/>
        ))}
    </article>
  )
}

export default UsersList