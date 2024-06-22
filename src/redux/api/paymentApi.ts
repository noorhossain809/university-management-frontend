import { IMeta, IMyCourse, IRoom, IStudent } from "@/types";
import { baseApi } from "./baseApi";
import { tagTypes } from "../tag-types";

const BASE_STUDENT_PAYMENT_URL = "/student-semester-payments";
export const paymentApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // get all students
    myPayments: build.query({
      query: (arg: Record<string, any>) => {
        return {
          url: `${BASE_STUDENT_PAYMENT_URL}/my-semester-payment`,
          method: "GET",
          params: arg,
        };
      },
      transformResponse: (response, meta: IMeta) => {
        return {
          myPayments: response,
          meta,
        };
      },
      providesTags: [tagTypes.myPayment],
    }),
    initiatePayment : build.mutation({
      query: (data: any) => {
        return {
          url: `${BASE_STUDENT_PAYMENT_URL}/initiate-payment`,
          method: "POST",
          data
        }
      },
      invalidatesTags: [tagTypes.myPayment]
    })
  }),
});

export const {
    useMyPaymentsQuery,
    useInitiatePaymentMutation
} = paymentApi;