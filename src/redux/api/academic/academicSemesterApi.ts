import { IAcademicSemester, IMeta } from '@/types';
import { tagTypes } from "@/redux/tag-types";
import { baseApi } from "../baseApi";

const academicSemester_url = '/academic-semester'

const academicSemesterApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        academicSemesters : build.query({
            query: (arg: Record<string, any>) => ({
                url: academicSemester_url,
                method: 'GET',
                params: arg
            }),
            transformResponse: (response: IAcademicSemester[], meta: IMeta) => {
                return {
                    academicSemesters : response,
                    meta
                }
            },
            providesTags: [tagTypes.academicSemester]
        }),
        academicSemester : build.query({
            query: (id) => ({
                url: `${academicSemester_url}/${id}`,
                method: 'GET',
            }),
            providesTags: [tagTypes.academicSemester]
        }),
        addAcademicSemester : build.mutation({
            query: (data) => ({
                url: academicSemester_url,
                method: 'POST',
                data
            }),
            invalidatesTags: [tagTypes.academicSemester]
        }),
        updateAcademicSemester : build.mutation({
            query: (data) => ({
                url: `${academicSemester_url}/${data.id}`,
                method: 'PATCH',
                data: data.body
            }),
            invalidatesTags: [tagTypes.academicSemester]
        }),
        deleteAcademicSemester : build.mutation({
            query: (id) => ({
                url: `${academicSemester_url}/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [tagTypes.academicSemester]
        })
    })
})

export const {
    useAcademicSemestersQuery, 
    useAcademicSemesterQuery,
    useAddAcademicSemesterMutation, 
    useDeleteAcademicSemesterMutation,
    useUpdateAcademicSemesterMutation
} = academicSemesterApi