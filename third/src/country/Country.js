import React from 'react'

const Country = ({ country }) => {
	const { flags, population, name } = country
	return (
		<div>
			<h1>name: {name.common}</h1>
			<img src={flags.png} alt="" />
			<p>population: {population}</p>
		</div>
	)
}

export default Country
