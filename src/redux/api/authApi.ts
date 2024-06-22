import { tagTypes } from "../tag-types"
import { baseApi } from "./baseApi"

const AUTH_URL = '/auth'

const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    userLogin: build.mutation({
        query: (loginData) => ({
            url: `${AUTH_URL}/login`,
            method: 'POST',
            data: loginData
        }),
        invalidatesTags: [tagTypes.user]
    }),
    userInfo: build.query({
        query: (id) => ({
            url: `/user/${id}`,
            method: 'GET',
        }),
        providesTags: [tagTypes.user]
    }),
    forgotPassword: build.mutation({
        query: (data) => ({
            url: `${AUTH_URL}/forgot-password`,
            method: 'POST',
            data
        })
    }),
    resetPassword: build.mutation({
        query: ({resetPasswordData, token}) => ({
            url: `${AUTH_URL}/reset-password`,
            method: 'POST',
            data : resetPasswordData,
            token
        })
    }),
  }),
})

export const { useUserLoginMutation, useUserInfoQuery, useForgotPasswordMutation, useResetPasswordMutation } = authApi