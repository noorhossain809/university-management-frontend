import { IAcademicDepartment, IMeta } from '@/types';
import { tagTypes } from "@/redux/tag-types";
import { baseApi } from "../baseApi";

const academicDepartment_url = '/academic-department'

const academicDepartmentApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        academicDepartments : build.query({
            query: (arg: Record<string, any>) => ({
                url: academicDepartment_url,
                method: 'GET',
                params: arg
            }),
            transformResponse: (response: IAcademicDepartment[], meta: IMeta) => {
                return {
                    academicDepartments : response,
                    meta
                }
            },
            providesTags: [tagTypes.academicDepartment]
        }),
        academicDepartment : build.query({
            query: (id) => ({
                url: `${academicDepartment_url}/${id}`,
                method: 'GET'
            }),
            providesTags: [tagTypes.academicDepartment]
        }),
        addAcademicDepartment : build.mutation({
            query: (data) => ({
                url: academicDepartment_url,
                method: 'POST',
                data
            }),
            invalidatesTags: [tagTypes.academicDepartment]
        }),
        updateAcademicDepartment : build.mutation({
            query: (data) => ({
                url: `${academicDepartment_url}/${data.id}`,
                method: 'PATCH',
                data: data.body
            }),
            invalidatesTags: [tagTypes.academicDepartment]
        }),
        deleteAcademicDepartment : build.mutation({
            query: (id) => ({
                url: `${academicDepartment_url}/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [tagTypes.academicDepartment]
        })
    })
})

export const {
    useAcademicDepartmentsQuery, 
    useAddAcademicDepartmentMutation, 
    useAcademicDepartmentQuery, 
    useUpdateAcademicDepartmentMutation, 
    useDeleteAcademicDepartmentMutation
} = academicDepartmentApi