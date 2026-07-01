import { useLoaderData } from 'react-router-dom'
import Foods from './Foods'
import './food.css'

const Food = () => {
	const data = useLoaderData()

	return (
		<div className="food-card">
			{data.categories.map((category) => (
				<Foods category={category} key={category.idCategory} />
			))}
		</div>
	)
}

export default Food
