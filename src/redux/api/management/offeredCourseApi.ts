import { IBuilding, ICourse, IDepartment, IMeta, IOfferedCourse } from "@/types";
import { baseApi } from "../baseApi";
import { tagTypes } from "@/redux/tag-types";

const Offered_Course_URL = '/offered-course'

const offeredCourseApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        offeredCourses : build.query({
            query : (arg: Record<string, any>) => ({
                url: Offered_Course_URL,
                method: "GET",
                params: arg
            }),
            transformResponse: (response: IOfferedCourse[], meta: IMeta) => {
                return {
                    offeredCourses: response,
                    meta
                }
            },
            providesTags: [tagTypes.offeredCourse]
        }),
        addOfferedCourse : build.mutation({
            query : (data) => ({
                url: Offered_Course_URL,
                method: "POST",
                data
            }),
            invalidatesTags: [tagTypes.offeredCourse]
        }),
        offeredCourse : build.query({
            query : (id) => ({
                url: `${Offered_Course_URL}/${id}`,
                method: "GET",
                
            }),
            providesTags: [tagTypes.offeredCourse]
        }),
        updateOfferedCourse : build.mutation({
            query : (data) => ({
                url: `${Offered_Course_URL}/${data.id}`,
                method: "PATCH",
                data: data.body
            }),
            invalidatesTags: [tagTypes.offeredCourse]
        }),
        deleteOfferedCourse : build.mutation({
            query : (id) => ({
                url: `${Offered_Course_URL}/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: [tagTypes.offeredCourse]
        })
    })
})

export const {
    useAddOfferedCourseMutation,
    useOfferedCoursesQuery,
    useOfferedCourseQuery,
    useUpdateOfferedCourseMutation,
    useDeleteOfferedCourseMutation
} = offeredCourseApi