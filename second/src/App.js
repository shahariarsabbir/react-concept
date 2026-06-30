import { useEffect, useState } from 'react'
import './App.css'

function App() {
	return (
		<div>
			{/* <Tosbih /> */}
			<Users />
		</div>
	)
}

// const Tosbih = () => {
// 	const [count, setCount] = useState(0)
// 	const increase = () => setCount(count + 1)
// 	const decrease = () => setCount(count - 1)
// 	return (
// 		<div className="App">
// 			<h2>Total Count {count}</h2>
// 			<button onClick={increase}>+</button>
// 			<button onClick={decrease}> - </button>
// 		</div>
// 	)
// }

const Users = (props) => {
	const [user, setuser] = useState([])
	useEffect(() => {
		fetch('https://jsonplaceholder.typicode.com/users')
			.then((res) => res.json())
			.then((data) => setuser(data))
	}, [])

	return (
		<div style={{ backgroundColor: 'blue' }}>
			<h2>USERS {user.length}</h2>
			{user.map((usr) => (
				<User name={usr.name} email={usr.email} />
			))}
			<Footer />
		</div>
	)
}

const User = ({ name, email }) => {
	return (
		<div
			style={{
				border: '2px solid red',
				backgroundColor: 'yellow',
				display: 'grid',

				justifyContent: 'center',
				gap: '20px',
			}}
		>
			<h3>name: {name}</h3>
			<p>Email: {email}</p>
		</div>
	)
}
const Footer = () => {
	return (
		<div>
			<footer style={{ backgroundColor: 'skyblue' }}>
				<h1>All rightreversed by @smshahariarsabbir</h1>

				<div>
					<b>contact me</b>
				</div>
				<div>
					<label htmlFor="">name</label>
					<input type="text" placaholder="Enter your name" />
				</div>
				<div>
					<label htmlFor="">what do you want to say</label>

					<textarea name="comments" id=""></textarea>
				</div>
				<div>
					<label htmlFor="">email</label>

					<input type="email" placeholder="Enter your mail" />
					<button type="submit">submit</button>
				</div>
			</footer>
		</div>
	)
}
export default App
