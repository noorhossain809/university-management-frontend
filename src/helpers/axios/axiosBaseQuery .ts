import { IMeta } from '@/types'
import type { BaseQueryFn } from '@reduxjs/toolkit/query'
import axios from 'axios'
import type { AxiosRequestConfig, AxiosError } from 'axios'
import { instance } from './axiosInstance'
import { message } from 'antd'

export const axiosBaseQuery =
  (
    { baseUrl }: { baseUrl: string } = { baseUrl: '' }
  ): BaseQueryFn<
    {
      url: string
      method: AxiosRequestConfig['method']
      data?: AxiosRequestConfig['data']
      params?: AxiosRequestConfig['params'],
      meta?: IMeta,
      contentType?: string,
      token?: string
    },
    unknown,
    unknown
  > =>
  async ({ url, method, data, params, contentType, token }) => {
    try {
      const result = await instance({ url: baseUrl + url, method, data, params, 
        headers: {
        "Content-Type": contentType || "application/json",
        Authorization: `Bearer ${token}`
      },
      withCredentials: true
    })
      // return result
      return {data: result.data}
    } catch (axiosError) {
      let err = axiosError as AxiosError
      return {
        error: {
          status: err.response?.status,
          data: err.response?.data || err.message,
        },
      }
    }
  }