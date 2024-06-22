import { authKey } from "@/constants/storageKey";
import { getNewAccessToken } from "@/services/auth.service";
import { IGenericErrorResponse, ResponseSuccessType } from "@/types";
import { getFromLocalStorage, setLocalStorage } from "@/utils/local-storage";
import axios from "axios";

const instance = axios.create();
instance.defaults.headers.post["Content-Type"] = "application/json";
instance.defaults.headers["Accept"] = "application/json";
instance.defaults.timeout = 60000;

// Add a request interceptor
instance.interceptors.request.use(
  function (config) {
    // Do something before request is sent
    const accessToken = getFromLocalStorage(authKey);
    if (accessToken) {
      config.headers.Authorization = accessToken;
    }
    return config;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  }
);

// Add a response interceptor

instance.interceptors.response.use(
  // @ts-ignore
  function (response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    const responseObject: ResponseSuccessType = {
      data: response?.data?.data,
      meta: response?.data?.meta,
    };
    return responseObject;
  },
  async function (error) {
    const config = error?.config;
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error
    if (error?.response?.status === 403 && !config?.sent) {
      config.sent = true;
      try {
        const response = await getNewAccessToken();
        // console.log(response);
        const accessToken = response?.data?.accessToken;
        // console.log("accessToken", accessToken);
        if (accessToken) {
          config.headers["Authorization"] = `Bearer ${accessToken}`;
          console.log("config ", config.headers.Authorization);
          setLocalStorage(authKey, accessToken);
          return instance(config);
        }
      } catch (tokenRefreshError) {
        console.error("Token refresh failed", tokenRefreshError);
        return Promise.reject(tokenRefreshError);
      }
    } else {
      const responseObject: IGenericErrorResponse = {
        statusCode: error.response.data.statusCode || 500,
        message: error.response.data.message || "Something Went Wrong!",
        errorMessages: error.response.data.message,
      };
      return responseObject;
    }

    //return Promise.reject(error);
  }
);

export { instance };
