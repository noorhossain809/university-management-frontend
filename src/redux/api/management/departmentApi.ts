import { IDepartment, IMeta } from "@/types";
import { baseApi } from "../baseApi";
import { tagTypes } from "@/redux/tag-types";

const Department_URL = '/departments'

const departmentApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        departments : build.query({
            query : (arg: Record<string, any>) => ({
                url: Department_URL,
                method: "GET",
                params: arg
            }),
            transformResponse: (response: IDepartment, meta: IMeta) => {
                return {
                    departments: response,
                    meta
                }
            },
            providesTags: [tagTypes.department]
        }),
        addDepartment : build.mutation({
            query : (data) => ({
                url: Department_URL,
                method: "POST",
                data
            }),
            invalidatesTags: [tagTypes.department]
        }),
        department : build.query({
            query : (id) => ({
                url: `${Department_URL}/${id}`,
                method: "GET",
                
            }),
            providesTags: [tagTypes.department]
        }),
        updateDepartment : build.mutation({
            query : (data) => ({
                url: `${Department_URL}/${data.id}`,
                method: "PATCH",
                data: data.body
            }),
            invalidatesTags: [tagTypes.department]
        }),
        deleteDepartment : build.mutation({
            query : (id) => ({
                url: `${Department_URL}/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: [tagTypes.department]
        })
    })
})

export const {useDepartmentsQuery,useAddDepartmentMutation, useDepartmentQuery, useUpdateDepartmentMutation, useDeleteDepartmentMutation} = departmentApi