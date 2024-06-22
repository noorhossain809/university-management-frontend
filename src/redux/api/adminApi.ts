import { IAdmin, IMeta } from './../../types/common';
import { tagTypes } from "../tag-types";
import { baseApi } from "./baseApi";

export const adminApi = baseApi.injectEndpoints({
    endpoints : (build) => ({
        admins : build.query({
            query: (arg: Record<string, any>) => ({
                url: "/admins",
                method: 'GET',
                params: arg
            }),
            transformResponse: (response: IAdmin[], meta: IMeta) => {
                return {
                    admins: response,
                    meta
                }
            },
            providesTags: [tagTypes.admin]
        }),
        addAdminWithFormData : build.mutation({
            query: (data) => ({
                url: "/user/create-admin",
                method: 'POST',
                data,
                contentType: "multipart/form-data",
            }),
            invalidatesTags: [tagTypes.admin]
        })
    })
})

export const {useAddAdminWithFormDataMutation, useAdminsQuery} = adminApi