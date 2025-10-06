import './App.css'
import VehiclesTable from './features/vehicles/VehiclesTable.tsx'
import { YMaps, Map, ZoomControl, Placemark } from '@pbe/react-yandex-maps'
import { useGetVehiclesQuery } from './features/vehicles/vehiclesApi.ts'
import { useMemo, useState } from 'react'
const apiKey = import.meta.env.VITE_YANDEX_MAPS_API_KEY

function App() {
	const { data: vehicles } = useGetVehiclesQuery()
	const [mapCenter, setMapCenter] = useState<number[]>([59.941446, 30.304665])
	const [mapZoom, setMapZoom] = useState<number>(11)

	const dotsOnMap = useMemo(() => {
		return vehicles?.map((vehicle) => {
			return [vehicle?.latitude, vehicle?.longitude]
		})
	}, [vehicles])
	const handleMapCenterChange = (coordinates: number[]) => {
		setMapCenter(coordinates)
		setMapZoom(14)
	}

	return (
		<div
			style={{
				display: 'flex',
				flexDirection: 'row',
				width: '100dvw',
			}}
		>
			<VehiclesTable handleMapCenterChange={handleMapCenterChange} />
			<YMaps query={{ apikey: apiKey }}>
				<Map
					style={{ flexGrow: 1 }}
					width={'auto'}
					height={'100dvh'}
					defaultState={{
						center: [30.304665, 59.941446],
						zoom: 14,
					}}
					state={{
						center: mapCenter,
						zoom: mapZoom,
					}}
					options={{
						avoidFractionalZoom: true,
						copyrightLogoVisible: false,
						copyrightProvidersVisible: false,
						copyrightUaVisible: false,
					}}
					onClick={() => console.log(mapZoom)}
				>
					<ZoomControl width={'100px'} />
					{dotsOnMap?.map((dots, idx) => {
						return (
							<Placemark
								key={idx}
								geometry={[dots[0], dots[1]]}
							/>
						)
					})}
				</Map>
			</YMaps>
		</div>
	)
}

export default App
