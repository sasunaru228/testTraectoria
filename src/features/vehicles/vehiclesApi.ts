import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Vehicle } from '../../models/types.ts'

export const vehiclesApi = createApi({
	reducerPath: 'vehiclesApi',
	baseQuery: fetchBaseQuery({
		baseUrl: 'https://ofc-test-01.tspb.su/test-task/',
	}),
	tagTypes: ['Vehicles'],
	endpoints: (builder) => ({
		getVehicles: builder.query<Vehicle[], void>({
			query: () => 'vehicles',
			providesTags: ['Vehicles'],
		}),

		createVehicle: builder.mutation<Vehicle, Partial<Vehicle>>({
			queryFn: async (newVehicle) => {
				const fakeVehicle = {
					...(newVehicle ?? {}),
					id: Date.now(),
				} as Vehicle
				return { data: fakeVehicle }
			},
			async onQueryStarted(newVehicle, { dispatch, queryFulfilled }) {
				void newVehicle
				try {
					const { data } = await queryFulfilled
					dispatch(
						vehiclesApi.util.updateQueryData(
							'getVehicles',
							undefined,
							(draft) => {
								draft.push(data)
							}
						)
					)
				} catch (error) {
					console.error('Create vehicle error:', error)
				}
			},
		}),

		updateVehicle: builder.mutation<Vehicle, Partial<Vehicle>>({
			queryFn: async (update) => {
				return { data: update as Vehicle }
			},
			async onQueryStarted(update, { dispatch, queryFulfilled }) {
				void update
				try {
					const { data } = await queryFulfilled
					dispatch(
						vehiclesApi.util.updateQueryData(
							'getVehicles',
							undefined,
							(draft) => {
								const idx = draft.findIndex(
									(v) => v.id === data.id
								)
								if (idx !== -1)
									draft[idx] = { ...draft[idx], ...data }
							}
						)
					)
				} catch (error) {
					console.error('Update vehicle error:', error)
				}
			},
		}),

		deleteVehicle: builder.mutation<
			{ success: boolean; id: number },
			number
		>({
			queryFn: async (id) => {
				return { data: { success: true, id } }
			},
			async onQueryStarted(id, { dispatch, queryFulfilled }) {
				try {
					await queryFulfilled
					dispatch(
						vehiclesApi.util.updateQueryData(
							'getVehicles',
							undefined,
							(draft) => {
								const idx = draft.findIndex((v) => v.id === id)
								if (idx !== -1) draft.splice(idx, 1)
							}
						)
					)
				} catch (error) {
					console.error('Delete vehicle error:', error)
				}
			},
		}),
	}),
})

export const {
	useGetVehiclesQuery,
	useCreateVehicleMutation,
	useUpdateVehicleMutation,
	useDeleteVehicleMutation,
} = vehiclesApi
