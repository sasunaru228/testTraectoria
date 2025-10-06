import { AddIcon } from '../../../icons/AddIcon.tsx'
import { IconButton } from '@mui/material'
import classes from './VehicleAddNew.module.css'
import { useState } from 'react'
import { useCreateVehicleMutation } from '../vehiclesApi.ts'

export const VehicleAddNew = () => {
	const [name, setName] = useState<string>('name')
	const [model, setModel] = useState<string>('model')
	const [year, setYear] = useState<number>(2000)
	const [color, setColor] = useState<string>('color')
	const [price, setPrice] = useState<number>(5000)

	const [createVehicle] = useCreateVehicleMutation()

	const handleAddClick = async () => {
		try {
			await createVehicle({
				name: name,
				model: model,
				year: year,
				color: color,
				price: price,
				latitude: 59.941446,
				longitude: 30.304665,
			})
		} catch (error) {
			console.error(error)
		}
	}

	return (
		<tr className={classes.addContainer}>
			<td>
				<input
					value={name}
					onChange={(e) => setName(e.target.value)}
					className={classes.myInput}
					type="text"
				/>
			</td>
			<td>
				<input
					value={model}
					onChange={(e) => setModel(e.target.value)}
					className={classes.myInput}
					type="text"
				/>
			</td>
			<td>
				<input
					value={year}
					onChange={(e) => setYear(Number(e.target.value))}
					className={classes.myInput}
					type="number"
				/>
				<input
					value={color}
					onChange={(e) => setColor(e.target.value)}
					className={classes.myInput}
					type="text"
				/>
			</td>
			<td>
				<div
					style={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'space-between',
					}}
				>
					<input
						value={price}
						onChange={(e) => setPrice(Number(e.target.value))}
						className={classes.myInput}
						type="number"
					/>
					<IconButton onClick={handleAddClick}>
						<AddIcon />
					</IconButton>
				</div>
			</td>
		</tr>
	)
}
