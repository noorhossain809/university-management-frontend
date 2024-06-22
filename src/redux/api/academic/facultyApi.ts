import { url } from "inspector";
import { baseApi } from "../baseApi";
import { tagTypes } from "@/redux/tag-types";
import { IAcademicFaculty, IMeta } from "@/types";

const faculty_url = '/academic-faculty'

export const facultyApi = baseApi.injectEndpoints({
    endpoints : (build) => ({
        academicFaculties : build.query({
            query: (arg: Record<string, any>) => ({
                url: faculty_url,
                method: 'GET',
                params: arg
                
            }),
            transformResponse: (response: IAcademicFaculty[], meta: IMeta) => {
                return {
                    academicFaculties: response,
                    meta
                }
            },
            providesTags: [tagTypes.academicFaculty]
        }),
        addAcademicFaculty : build.mutation({
            query: (data) => ({
                url: faculty_url,
                method: 'POST',
                data
            }),
            invalidatesTags: [tagTypes.academicFaculty]
        }),
        academicFaculty : build.query({
            query: (id: string | string[] | undefined) => ({
                url: `${faculty_url}/${id}`,
                method: 'GET',
                
            }),
            providesTags: [tagTypes.academicFaculty]
        }),
         updateAcademicFaculty : build.mutation({
            query: (data: any) => ({
                url: `${faculty_url}/${data?.id}`,
                method: 'PATCH',
                data: data.body
            }),
            invalidatesTags: [tagTypes.academicFaculty]
        }),
         deleteAcademicFaculty : build.mutation({
            query: (id) => ({
                url: `${faculty_url}/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [tagTypes.academicFaculty]
        }),
    })
})

export const {
    useAddAcademicFacultyMutation, 
    useAcademicFacultiesQuery, 
    useAcademicFacultyQuery,
    useUpdateAcademicFacultyMutation,
    useDeleteAcademicFacultyMutation
} = facultyApi