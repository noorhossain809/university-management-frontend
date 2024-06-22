import { IMeta, IRoom, ISemesterRegistration } from "@/types";
import { baseApi } from "../baseApi";
import { tagTypes } from "@/redux/tag-types";

const semester_url = '/semesters'

const semesterRegistrationApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        semestersRegistrations : build.query({
            query : (arg: Record<string, any>) => ({
                url: semester_url,
                method: "GET",
                params: arg
            }),
            transformResponse: (response: ISemesterRegistration[], meta: IMeta) => {
                return {
                    semesters: response,
                    meta
                }
            },
            providesTags: [tagTypes.semester]
        }),
        addSemesterRegistration : build.mutation({
            query : (data) => ({
                url: `${semester_url}/registration`,
                method: "POST",
                data
            }),
            invalidatesTags: [tagTypes.semester]
        }),
        semestersRegistration : build.query({
            query : (id) => ({
                url: `${semester_url}/${id}`,
                method: "GET",
                
            }),
            providesTags: [tagTypes.semester]
        }),
        updateSemestersRegistration : build.mutation({
            query : (data) => ({
                url: `${semester_url}/${data.id}`,
                method: "PATCH",
                data: data.body
            }),
            invalidatesTags: [tagTypes.semester]
        }),
        deleteSemestersRegistration : build.mutation({
            query : (id) => ({
                url: `${semester_url}/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: [tagTypes.semester]
        }),
        getMyRegistration : build.query({
            query : () => ({
                url: `${semester_url}/my-registration`,
                method: "GET",
            }),
            providesTags: [tagTypes.courseRegistration]
        }),
        startMyRegistration : build.mutation({
            query : () => ({
                url: `${semester_url}/start-registration`,
                method: "POST",
            }),
            invalidatesTags: [tagTypes.courseRegistration]
        }),
        mySemesterRegistrationCourses : build.query({
            query : () => ({
                url: `${semester_url}/my-semester-and-courses`,
                method: "GET",
            }),
            providesTags: [tagTypes.courseRegistration]
        }),
        enrolledIntoCourse : build.mutation({
            query : (data) => ({
                url: `${semester_url}/enrolled-into-course`,
                method: "POST",
                data
            }),
            invalidatesTags: [tagTypes.courseRegistration]
        }),
        withdrawFromCourse : build.mutation({
            query : (data) => ({
                url: `${semester_url}/withdraw-from-course`,
                method: "POST",
                data
            }),
            invalidatesTags: [tagTypes.courseRegistration]
        }),
        confirmMyRegistration : build.mutation({
            query : () => ({
                url: `${semester_url}/confirm-my-registration`,
                method: "POST"
            }),
            invalidatesTags: [tagTypes.courseRegistration]
        }),
        startNewSemester : build.mutation({
            query : (id) => ({
                url: `${semester_url}/${id}/start-new-semester`,
                method: "POST"
            }),
            invalidatesTags: [tagTypes.courseRegistration]
        }),
    })
})

export const {
    useAddSemesterRegistrationMutation,
    useSemestersRegistrationsQuery,
    useSemestersRegistrationQuery,
    useUpdateSemestersRegistrationMutation,
    useGetMyRegistrationQuery,
    useStartMyRegistrationMutation,
    useMySemesterRegistrationCoursesQuery,
    useEnrolledIntoCourseMutation,
    useWithdrawFromCourseMutation,
    useConfirmMyRegistrationMutation,
    useStartNewSemesterMutation
} = semesterRegistrationApi