import './App.css'

function App() {
	const students = ['sabi', 'fashmo', 'william', 'gissle']
	var myname = `sm shahariar sabbir`
	var mytitle = 'web developer'
	return (
		<div>
			<ul>
				{students.map((student) => (
					<li key={student}>{student}</li>
				))}
			</ul>
			<Bondhu name={myname} />
			<AboutMe name={myname} title={mytitle} />
		</div>
	)
}

const Bondhu = ({ name }) => {
	return (
		<div>
			<h1>His name is {name}</h1>
		</div>
	)
}

const AboutMe = ({ title, name }) => {
	return (
		<div>
			<div className="about-me">
				<h1>He is a {title}</h1>
				<h3>he works for {name}</h3>
			</div>
		</div>
	)
}

export default App
