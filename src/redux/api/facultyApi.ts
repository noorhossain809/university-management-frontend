import { IAdmin, ICoreFaculty, IFaculty, IFacultyCourse, IMeta } from './../../types/common';
import { tagTypes } from "../tag-types";
import { baseApi } from "./baseApi";

export const facultyApi = baseApi.injectEndpoints({
    endpoints : (build) => ({
        faculties : build.query({
            query: (arg: Record<string, any>) => ({
                url: "/faculties",
                method: 'GET',
                params: arg
            }),
            transformResponse: (response: IFaculty[], meta: IMeta) => {
                return {
                    faculties: response,
                    meta
                }
            },
            providesTags: [tagTypes.faculty]
        }),
        faculty : build.query({
            query: (id) => ({
                url: `/faculties/${id}`,
                method: 'GET',
               
            }),
            providesTags: [tagTypes.faculty]
        }),
        getCoreFaculties : build.query({
            query: (arg: Record<string, any>) => ({
                url: "/faculties/all",
                method: 'GET',
                params: arg
            }),
            transformResponse: (response: IFaculty[], meta: IMeta) => {
                return {
                    faculties: response,
                    meta
                }
            },
            providesTags: [tagTypes.faculty]
        }),
        addFacultyWithFormData : build.mutation({
            query: (data) => ({
                url: "/user/create-faculty",
                method: 'POST',
                data,
                contentType: "multipart/form-data",
            }),
            invalidatesTags: [tagTypes.faculty]
        }),
        getMyCourses: build.query({
            query: (arg: Record<string , any>) => ({
                url: '/faculties/my-courses',
                method: 'GET',
                params: arg
            }),
            transformResponse: (response: IFacultyCourse[], meta: IMeta) => {
                return {
                    facultyCourses: response,
                    meta
                }
            },
            providesTags: [tagTypes.student]
        }),
        getMyCourseStudents: build.query({
            query: (arg: Record<string , any>) => ({
                url: '/faculties/my-course-student',
                method: 'GET',
                params: arg
            }),
            transformResponse: (response: ICoreFaculty[], meta: IMeta) => {
                return {
                    facultyCourseStudent: response,
                    meta
                }
            },
            providesTags: [tagTypes.student]
        })
    })
})

export const {
    useFacultiesQuery, 
    useFacultyQuery,
    useAddFacultyWithFormDataMutation, 
    useGetMyCoursesQuery, 
    useGetMyCourseStudentsQuery,
    useGetCoreFacultiesQuery
} = facultyApi