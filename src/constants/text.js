/* eslint-disable prettier/prettier */
export const TEXT = {
  ANY_INFORMATION: 'Any Information',
  GOOGLE_API_KEY: 'AIzaSyDSX5cMWktR3MiF6B4N0oi2Ph6QqJhMacI',
};

export const ENDPOINTS = {
  BASE_URL: 'https://www.anyinformation.com',
  LOGIN: '/api/auth/login',
  REGISTER: '/api/auth/register',
  LOGOUT: '/api/auth/logout',
  GET_USER: '/api/auth/user',
  UPDATE_USER: '/api/auth/update',
  FORGOT_PASSWORD: '/api/password/forgot',
  RESET_PASSWORD: '/api/password/reset',
  REFRESH_TOKEN: '/api/auth/refresh',
  NEARBY_SEARCH: '/api/google/place/nearbysearch',
  NEARBY_SERARCH_V2: '/api/google/place/nearbysearch/v2',
  PLACE_DETAILS: '/api/google/place/details',
  PLACE_DETAILS_V2: '/api/google/place/details/v2',
  NEARBY_WITH_DETAILS: '/api/google/place/nearbysearch/details',
  GET_ALL_FAVOURITES: '/api/bookmark/user-bookmarks',
  BOOKMARK_TOGGLE: '/api/bookmark/toggle',
  PINCODE_SEARCH: '/api/pincode/',
};

export const LOCAL_SESSION_KEY = {
  TOKEN: 'token',
  TOKENTYPE: 'tokenType',
  BOOKMARK: 'Bookmark',
};
