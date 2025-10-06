import styles from '../VehiclesTable.module.css'
import { IconButton } from '@mui/material'
import { Edit } from '../../../icons/Edit.tsx'
import { MapIcon } from '../../../icons/Map.tsx'
import type { Vehicle } from '../../../models/types.ts'
import { CheckIcon } from '../../../icons/CheckIcon.tsx'
import classes from './VehicleRow.module.css'
import { useState } from 'react'
import {
	useDeleteVehicleMutation,
	useUpdateVehicleMutation,
} from '../vehiclesApi.ts'
import { DeleteIcons } from '../../../icons/DeleteIcons.tsx'

interface VehicleRowProps {
	vehicle: Vehicle
	hoverId: number | null
	setHoverId: (id: number | null) => void
	handleMapCenterChange: (num: number[]) => void
	editMode: number | null
	setEditMode: (id: number | null) => void
}

export const VehicleRow = ({
	vehicle,
	hoverId,
	setHoverId,
	handleMapCenterChange,
	editMode,
	setEditMode,
}: VehicleRowProps) => {
	const [inputName, setInputName] = useState<string>(vehicle.name)
	const [inputPrice, setInputPrice] = useState<string>(
		vehicle.price.toString()
	)
	const [updateVehicle] = useUpdateVehicleMutation()
	const [deleteVehicle] = useDeleteVehicleMutation()
	const handleSaveClick = async () => {
		try {
			await updateVehicle({
				id: vehicle.id,
				name: inputName,
				price: Number(inputPrice),
			}).unwrap()
			console.log('Vehicle updated successfully')
		} catch (error) {
			console.error('Error updating vehicle:', error)
		}
	}

	const handleDeleteClick = async (id: number) => {
		try {
			await deleteVehicle(id).unwrap()
			console.log('Vehicle deleted successfully')
		} catch (error) {
			console.error('Error deleting vehicle:', error)
		}
	}

	return (
		<tr
			key={vehicle.id}
			onMouseEnter={() =>
				editMode === null ? setHoverId(vehicle.id) : null
			}
			onMouseLeave={() => setHoverId(null)}
		>
			<td>
				{editMode === vehicle.id ? (
					<input
						className={classes.myInput}
						value={inputName?.toString()}
						onChange={(e) => setInputName(e.target.value)}
					/>
				) : (
					vehicle.name
				)}
			</td>
			<td>{vehicle.model}</td>
			<td>{vehicle.year}</td>
			<td style={{ padding: '0' }}>
				<div className={styles.toEdit}>
					<span>
						{editMode === vehicle.id ? (
							<input
								onChange={(e) => setInputPrice(e.target.value)}
								className={classes.myInput}
								value={inputPrice?.toString()}
							/>
						) : (
							vehicle.price
						)}
						$
					</span>
					<div>
						{editMode === vehicle.id ? (
							<>
								<IconButton
									onClick={() => {
										setEditMode(null)
										handleSaveClick()
									}}
								>
									<CheckIcon />
								</IconButton>
								<IconButton
									onClick={() =>
										handleMapCenterChange([
											vehicle.latitude,
											vehicle.longitude,
										])
									}
								>
									<MapIcon />
								</IconButton>
							</>
						) : hoverId === vehicle.id ? (
							<>
								<IconButton
									onClick={() =>
										handleDeleteClick(vehicle.id)
									}
								>
									<DeleteIcons />
								</IconButton>
								<IconButton
									onClick={() => setEditMode(vehicle.id)}
								>
									<Edit />
								</IconButton>
								<IconButton
									onClick={() =>
										handleMapCenterChange([
											vehicle.latitude,
											vehicle.longitude,
										])
									}
								>
									<MapIcon />
								</IconButton>
							</>
						) : null}
					</div>
				</div>
			</td>
		</tr>
	)
}
