import { IBuilding, ICourse, IDepartment, IMeta, IOfferedCourse, IOfferedCourseSection } from "@/types";
import { baseApi } from "../baseApi";
import { tagTypes } from "@/redux/tag-types";

const Offered_Course_section_URL = '/offered-course-section'

const offeredCourseSectionApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        offeredCourseSections : build.query({
            query : (arg: Record<string, any>) => ({
                url: Offered_Course_section_URL,
                method: "GET",
                params: arg
            }),
            transformResponse: (response: IOfferedCourseSection[], meta: IMeta) => {
                return {
                    offeredCourseSections: response,
                    meta
                }
            },
            providesTags: [tagTypes.offeredCourseSection]
        }),
        addOfferedCourseSection : build.mutation({
            query : (data) => ({
                url: Offered_Course_section_URL,
                method: "POST",
                data
            }),
            invalidatesTags: [tagTypes.offeredCourseSection]
        }),
        offeredCourseSection : build.query({
            query : (id) => ({
                url: `${Offered_Course_section_URL}/${id}`,
                method: "GET",
                
            }),
            providesTags: [tagTypes.offeredCourseSection]
        }),
        updateOfferedCourseSection : build.mutation({
            query : (data) => ({
                url: `${Offered_Course_section_URL}/${data.id}`,
                method: "PATCH",
                data: data.body
            }),
            invalidatesTags: [tagTypes.offeredCourseSection]
        }),
        deleteOfferedCourseSection : build.mutation({
            query : (id) => ({
                url: `${Offered_Course_section_URL}/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: [tagTypes.offeredCourseSection]
        })
    })
})

export const {
    useAddOfferedCourseSectionMutation,
    useOfferedCourseSectionsQuery,
    useOfferedCourseSectionQuery,
    useUpdateOfferedCourseSectionMutation,
    useDeleteOfferedCourseSectionMutation
} = offeredCourseSectionApi