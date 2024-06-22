import { IMeta, IStudentEnrolledCourseMark } from './../../types/common';
import { tagTypes } from "../tag-types";
import { baseApi } from "./baseApi";

export const studentEnrolledCourseMarkApi = baseApi.injectEndpoints({
    endpoints : (build) => ({
        getStudentEnrolledCourseMarks : build.query({
            query: (arg: Record<string, any>) => ({
                url: "/student-enrolled-course-marks",
                method: 'GET',
                params: arg
            }),
            transformResponse: (response: IStudentEnrolledCourseMark[], meta: IMeta) => {
                return {
                    studentEnrolledCourseMarks: response,
                    meta
                }
            },
            providesTags: [tagTypes.studentEnrolledCourseMarks]
        }),
       updateMarks : build.mutation({
        query: (data) => ({
            url: "/student-enrolled-course-marks/update-marks",
            method: 'PATCH',
            data
        }),
        invalidatesTags: [tagTypes.studentEnrolledCourseMarks]
       }),
       updateFinalMarks : build.mutation({
        query: (data) => ({
            url: "/student-enrolled-course-marks/update-final-marks",
            method: 'PATCH',
            data
        }),
        invalidatesTags: [tagTypes.studentEnrolledCourseMarks]
       })
        
        
    })
})

export const {
    useGetStudentEnrolledCourseMarksQuery,
    useUpdateMarksMutation,
    useUpdateFinalMarksMutation
} = studentEnrolledCourseMarkApi