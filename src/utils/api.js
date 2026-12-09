import {Alert} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import request from './request';
export const api = async config => {
  const connectionState = await NetInfo.fetch();
  if (connectionState.isConnected) {
    return fetchResponse(config);
  }

  const error = {
    data: {
      msg: 'Kindly Check Your Internet Connectivity !!',
      alertShown: true,
    },
  };

  Alert.alert('Alert', error.data.msg);
  throw error;
};

export const isSessionExpired = error => {
  const errorData = error?.data || error?.response?.data || {};
  return errorData.statusCode === 403 && !errorData.isNonApiResponse;
};

const fetchResponse = config => {
  return request(config);
};
