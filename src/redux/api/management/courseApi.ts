import { IBuilding, ICourse, IDepartment, IMeta } from "@/types";
import { baseApi } from "../baseApi";
import { tagTypes } from "@/redux/tag-types";

const Course_URL = '/course'

const courseApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        courses : build.query({
            query : (arg: Record<string, any>) => ({
                url: Course_URL,
                method: "GET",
                params: arg
            }),
            transformResponse: (response: ICourse[], meta: IMeta) => {
                return {
                    courses: response,
                    meta
                }
            },
            providesTags: [tagTypes.course]
        }),
        addCourse : build.mutation({
            query : (data) => ({
                url: Course_URL,
                method: "POST",
                data
            }),
            invalidatesTags: [tagTypes.course]
        }),
        course : build.query({
            query : (id) => ({
                url: `${Course_URL}/${id}`,
                method: "GET",
                
            }),
            providesTags: [tagTypes.course]
        }),
        updateCourse : build.mutation({
            query : (data) => ({
                url: `${Course_URL}/${data.id}`,
                method: "PATCH",
                data: data.body
            }),
            invalidatesTags: [tagTypes.course]
        }),
        deleteCourse : build.mutation({
            query : (id) => ({
                url: `${Course_URL}/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: [tagTypes.course]
        })
    })
})

export const {
    useAddCourseMutation,
    useCoursesQuery,
    useCourseQuery,
    useUpdateCourseMutation,
    useDeleteCourseMutation
} = courseApi