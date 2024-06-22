import { IBuilding, IDepartment, IMeta } from "@/types";
import { baseApi } from "../baseApi";
import { tagTypes } from "@/redux/tag-types";

const Building_URL = '/buildings'

const buildingApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        buildings : build.query({
            query : (arg: Record<string, any>) => ({
                url: Building_URL,
                method: "GET",
                params: arg
            }),
            transformResponse: (response: IBuilding[], meta: IMeta) => {
                return {
                    buildings: response,
                    meta
                }
            },
            providesTags: [tagTypes.building]
        }),
        addBuilding : build.mutation({
            query : (data) => ({
                url: Building_URL,
                method: "POST",
                data
            }),
            invalidatesTags: [tagTypes.building]
        }),
        building : build.query({
            query : (id) => ({
                url: `${Building_URL}/${id}`,
                method: "GET",
                
            }),
            providesTags: [tagTypes.building]
        }),
        updateBuilding : build.mutation({
            query : (data) => ({
                url: `${Building_URL}/${data.id}`,
                method: "PATCH",
                data: data.body
            }),
            invalidatesTags: [tagTypes.building]
        }),
        deleteBuilding : build.mutation({
            query : (id) => ({
                url: `${Building_URL}/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: [tagTypes.building]
        })
    })
})

export const {useAddBuildingMutation, useBuildingsQuery, useBuildingQuery, useUpdateBuildingMutation, useDeleteBuildingMutation} = buildingApi