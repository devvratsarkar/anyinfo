import axios from 'axios/dist/browser/axios.cjs';
import {ENDPOINTS} from '../constants/text';

/**
 * Create an Axios Client with defaults
 */
const client = axios.create({
  baseURL: ENDPOINTS.BASE_URL,
});

/**
 * Request Wrapper with default success/error actions
 */
const request = function (options) {
  const onSuccess = function (response) {
    console.debug('Request Successful!', response);
    return response.data;
  };

  const onError = function (error) {
    console.error('Request Failed:', error.config);

    const rawErrorData = error.response?.data;
    // HTML error pages (e.g. the server's bot filter) are not API responses,
    // so callers must not read their status as a real auth error.
    const isNonApiResponse =
      typeof rawErrorData === 'string' &&
      /^\s*</.test(rawErrorData);
    const errorData =
      rawErrorData && typeof rawErrorData === 'object'
        ? rawErrorData
        : {
            msg: isNonApiResponse
              ? 'Server is unavailable right now. Please try again later.'
              : typeof rawErrorData === 'string' && rawErrorData.trim() !== ''
              ? rawErrorData
              : error.message || 'Request failed.',
          };

    const structuredError = {
      statusCode: error.response?.status,
      data: {
        statusCode: error.response?.status,
        isNonApiResponse,
        ...errorData,
      },
    };

    if (!structuredError.data.msg && error.message) {
      structuredError.data.msg = error.message;
    }

    if (error.response) {
      // Request was made but server responded with something
      // other than 2xx
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
      console.error('Headers:', error.response.headers);
    } else {
      // Something else happened while setting up the request
      // triggered the error
      console.error('Error Message:', error.message);
    }

    return Promise.reject(structuredError);
  };
  return client(options).then(onSuccess).catch(onError);
};

export default request;
