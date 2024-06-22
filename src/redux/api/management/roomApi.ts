import { IMeta, IRoom } from "@/types";
import { baseApi } from "../baseApi";
import { tagTypes } from "@/redux/tag-types";

const Room_URL = '/rooms'

const roomApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        rooms : build.query({
            query : (arg: Record<string, any>) => ({
                url: Room_URL,
                method: "GET",
                params: arg
            }),
            transformResponse: (response: IRoom[], meta: IMeta) => {
                return {
                    rooms: response,
                    meta
                }
            },
            providesTags: [tagTypes.room]
        }),
        addRoom : build.mutation({
            query : (data) => ({
                url: Room_URL,
                method: "POST",
                data
            }),
            invalidatesTags: [tagTypes.room]
        }),
        room : build.query({
            query : (id) => ({
                url: `${Room_URL}/${id}`,
                method: "GET",
                
            }),
            providesTags: [tagTypes.room]
        }),
        updateRoom : build.mutation({
            query : (data) => ({
                url: `${Room_URL}/${data.id}`,
                method: "PATCH",
                data: data.body
            }),
            invalidatesTags: [tagTypes.room]
        }),
        deleteRoom : build.mutation({
            query : (id) => ({
                url: `${Room_URL}/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: [tagTypes.room]
        })
    })
})

export const {
    useAddRoomMutation,
    useRoomsQuery,
    useRoomQuery,
    useUpdateRoomMutation,
    useDeleteRoomMutation
} = roomApi