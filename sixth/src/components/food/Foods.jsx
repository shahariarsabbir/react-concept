import React from 'react'
import { useLoaderData } from 'react-router-dom'
import './foods.css'

const Foods = () => {
	const data = useLoaderData()

	return (
		<div className="foods-container">
			{data.categories.map((category) => (
				<div key={category.idCategory}>
					<h2>{category.strCategory}</h2>
					<img
						src={category.strCategoryThumb}
						alt={category.strCategory}
						width="200"
					/>
					<p>{category.strCategoryDescription}</p>
				</div>
			))}
		</div>
	)
}

export default Foods
