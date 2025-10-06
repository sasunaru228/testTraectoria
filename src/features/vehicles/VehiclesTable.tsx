import { useMemo, useState } from 'react'
import { useGetVehiclesQuery } from './vehiclesApi'
import styles from './VehiclesTable.module.css'
import { ArrowUp } from '../../icons/ArrowUp.tsx'
import { ArrowDown } from '../../icons/ArrowDown.tsx'
import type { Vehicle } from '../../models/types.ts'
import { Button, IconButton } from '@mui/material'
import { VehicleRow } from './VehicleRow/VehicleRow.tsx'
import { VehicleAddNew } from './VehicleAddNew/VehicleAddNew.tsx'

type SortKey = 'price' | 'year' | null
type SortOrder = 'up' | 'down'
interface VehiclesTableProps {
	handleMapCenterChange: (num: number[]) => void
}

const VehiclesTable = ({ handleMapCenterChange }: VehiclesTableProps) => {
	const { data: vehicles, isLoading, isError } = useGetVehiclesQuery()
	const [sortKey, setSortKey] = useState<SortKey>(null)
	const [sortOrder, setSortOrder] = useState<SortOrder>('up')
	const [hoverId, setHoverId] = useState<number | null>(null)
	const [editMode, setEditMode] = useState<number | null>(null)

	const sortedVehicles: Vehicle[] = useMemo(() => {
		if (!vehicles) return []
		if (sortKey === null) return vehicles
		return vehicles.toSorted((a, b) => {
			const valueA = a[sortKey]
			const valueB = b[sortKey]
			return sortOrder === 'up' ? valueA - valueB : valueB - valueA
		})
	}, [vehicles, sortKey, sortOrder])

	if (isLoading) return <p>Загрузка...</p>
	if (isError) return <p>Ошибка при загрузке данных</p>

	const handleSortClick = (key: SortKey) => {
		console.log(sortKey)
		if (sortKey === key) {
			setSortOrder(sortOrder === 'up' ? 'down' : 'up')
		} else {
			setSortKey(key)
			setSortOrder('up')
		}
	}

	return (
		<div className={styles.container}>
			<table className={styles.table}>
				<thead>
					<tr>
						<th>Name</th>
						<th>Model</th>
						<th>
							<div className={styles.sorableContainer}>
								Year
								<IconButton
									style={{
										backgroundColor:
											sortKey === 'year'
												? '#FFF'
												: 'darkgrey',
									}}
									onClick={() => handleSortClick('year')}
								>
									{sortKey === 'year' &&
									sortOrder === 'up' ? (
										<ArrowUp />
									) : (
										<ArrowDown />
									)}
								</IconButton>
							</div>
						</th>
						<th>
							<div className={styles.sorableContainer}>
								Price
								<div>
									<IconButton
										style={{
											backgroundColor:
												sortKey === 'price'
													? '#FFF'
													: 'darkgrey',
											marginRight: '10px',
										}}
										onClick={() => handleSortClick('price')}
									>
										{sortKey === 'price' &&
										sortOrder === 'up' ? (
											<ArrowUp />
										) : (
											<ArrowDown />
										)}
									</IconButton>
									<Button
										onClick={() => setSortKey(null)}
										disabled={sortKey === null}
										style={{
											backgroundColor:
												sortKey === null
													? 'darkgrey'
													: '#FFF',
										}}
									>
										Clear
									</Button>
								</div>
							</div>
						</th>
					</tr>
				</thead>
				<tbody>
					{sortedVehicles?.map((v) => (
						<VehicleRow
							key={v.id}
							vehicle={v}
							hoverId={hoverId}
							setHoverId={setHoverId}
							handleMapCenterChange={handleMapCenterChange}
							editMode={editMode}
							setEditMode={setEditMode}
						/>
					))}
					<VehicleAddNew />
				</tbody>
			</table>
		</div>
	)
}

export default VehiclesTable
