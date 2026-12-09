import _ from 'lodash';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {PermissionsAndroid} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import {Platform} from 'react-native';
import {Linking} from 'react-native';
import {Alert} from 'react-native';
import {LOCAL_SESSION_KEY} from '../constants/text';
import {getAnalytics, logEvent} from '@react-native-firebase/analytics';

const analyticsInstance = getAnalytics();

// Analytics event
export const captureAppOpen = async () =>
  await logEvent(analyticsInstance, 'app_open');

export const captureUserLogin = async loginType =>
  await logEvent(analyticsInstance, 'login', {
    method: loginType,
  });

export const captureUserSignUp = async signUpType =>
  await logEvent(analyticsInstance, 'sign_up', {method: signUpType});

export const captureScreenLoader = async (screenClassName, screenName) =>
  await logEvent(analyticsInstance, 'screen_view', {
    screen_class: screenClassName,
    screen_name: screenName,
  });

export const captureSearch = async keyword =>
  await logEvent(analyticsInstance, 'search', {
    search_term: keyword,
  });

export const captureSelectedItem = async (itemId, name) =>
  await logEvent(analyticsInstance, 'select_item', {
    item_list_id: itemId,
    item_list_name: name,
  });

export const captureSelectedContent = async (itemId, contentType) =>
  await logEvent(analyticsInstance, 'select_content', {
    item_id: itemId,
    content_type: contentType,
  });

export const captureLogShare = async (itemId, contentType, method) =>
  await logEvent(analyticsInstance, 'share', {
    item_id: itemId,
    content_type: contentType,
    method: method,
  });

export const captureViewItemList = async itemListName =>
  await logEvent(analyticsInstance, 'view_item_list', {
    item_list_name: itemListName,
  });

export const captureCustomEvent = async (eventName, payload) =>
  await logEvent(analyticsInstance, eventName, payload);

//////////////

export const isEmptyObj = obj => _.isEmpty(obj);

export const createReducer = (initialState, handlers) =>
  function reducer(state = initialState, action) {
    if ({}.hasOwnProperty.call(handlers, action.type)) {
      return handlers[action.type](state, action);
    }
    return state;
  };

export const strongMove = (navigation, route) => {
  navigation.reset({
    index: 0,
    routes: [{name: route}],
  });
};

export const getPlaceCoordinates = place => {
  const geometry = place?.geometry;
  const location = geometry?.location;
  const latitude = location?.lat ?? geometry?.lat;
  const longitude = location?.lng ?? geometry?.lng;

  if (!validateStr(latitude) || !validateStr(longitude)) {
    return null;
  }

  return {
    latitude: Number(latitude),
    longitude: Number(longitude),
  };
};

// User location is "lat,lng". 1 degree of latitude is about 111 km.
export const addKm = (places, userLocation) => {
  const [userLat, userLng] = String(userLocation || '').split(',').map(Number);
  if (!Number.isFinite(userLat) || !Number.isFinite(userLng)) {
    return places || [];
  }

  return (places || []).map(place => {
    const point = getPlaceCoordinates(place);
    if (!point) {
      return place;
    }

    const latKm = (point.latitude - userLat) * 111;
    const lngKm =
      (point.longitude - userLng) * 111 * Math.cos((userLat * Math.PI) / 180);
    const km = Math.sqrt(latKm * latKm + lngKm * lngKm);

    return {...place, km: km < 0.1 ? '<0.1' : km.toFixed(1)};
  });
};

export const buildGoogleMapsDirectionsUrl = (lat, lng) =>
  `https://www.google.com/maps?saddr=#ILOVEANYINFORMATION&daddr=${lat},${lng}`;

export const openMap = (lat, lng, title) => {
  if (!validateStr(lat) || !validateStr(lng)) {
    Alert.alert('Location is not available');
    return;
  }

  const latitude = lat;
  const longitude = lng;
  const label = encodeURIComponent(title || 'Destination');

  const url = Platform.select({
    ios: 'maps:' + latitude + ',' + longitude + '?q=' + label,
    android: 'geo:' + latitude + ',' + longitude + '?q=' + label,
  });

  Linking.canOpenURL(url)
    .then(supported => {
      if (supported) {
        return Linking.openURL(url);
      }

      return Linking.openURL(buildGoogleMapsDirectionsUrl(latitude, longitude));
    })
    .catch(() => {
      Alert.alert('Unable to open maps for this location');
    });
};

export const callNumber = phone => {
  // console.log('callNumber ----> ', phone);
  let phoneNumber = phone;
  if (Platform.OS !== 'android') {
    phoneNumber = `telprompt:${phone}`;
  } else {
    phoneNumber = `tel:${phone}`;
  }
  Linking.canOpenURL(phoneNumber)
    .then(supported => {
      if (!supported) {
        Alert.alert('Phone number is not available');
      } else {
        return Linking.openURL(phoneNumber);
      }
    })
    .catch(err => console.log(err));
};

export const validateStr = str =>
  str !== '' && str !== null && str !== undefined ? true : false;

export const validatePeopleName = str =>
  /^(([A-Za-z]+[\-\']?)*([A-Za-z]+)?\s)+([A-Za-z]+[\-\']?)*([A-Za-z]+)?$/.test(
    str,
  );

export const validateEmail = str => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str);

export const storeData = (key, value) => {
  console.log('Storing session');
  return AsyncStorage.setItem(key, value);
};

export const getData = key => {
  return AsyncStorage.getItem(key);
};

export const clearData = async () => {
  console.log('Clearing Data !!');
  await AsyncStorage.setItem(LOCAL_SESSION_KEY.TOKEN, '');
  await AsyncStorage.setItem(LOCAL_SESSION_KEY.TOKENTYPE, '');
  return true;
};

export const toTitleCase = str => {
  return str.replace(/\w\S*/g, function (txt) {
    return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
  });
};

// Without forceRequestLocation, declining Google's "Location Accuracy" prompt
// fails the request even though device location is on.
export const LOCATION_OPTIONS = {
  enableHighAccuracy: true,
  timeout: 15000,
  maximumAge: 10000,
  forceRequestLocation: true,
};

export const showLocationError = () =>
  Alert.alert(
    'Location unavailable',
    'Unable to get your current location. Please turn on location and try again.',
  );

export const fetchCurrentLocation = (gotPosition, positionErr) => {
  if (Platform.OS === 'android') {
    PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    )
      .then(status => {
        if (status === PermissionsAndroid.RESULTS.GRANTED) {
          Geolocation.getCurrentPosition(
            gotPosition,
            positionErr,
            LOCATION_OPTIONS,
          );
        } else if (typeof positionErr === 'function') {
          positionErr({
            code: 1,
            message: 'Location permission denied',
          });
        }
      })
      .catch(err => {
        if (typeof positionErr === 'function') {
          positionErr(err);
        }
      });
  } else {
    Promise.resolve(Geolocation.requestAuthorization('whenInUse'))
      .then(status => {
        if (status === 'granted') {
          Geolocation.getCurrentPosition(
            gotPosition,
            positionErr,
            LOCATION_OPTIONS,
          );
        } else if (typeof positionErr === 'function') {
          positionErr({
            code: 1,
            message: 'Location permission denied',
          });
        }
      })
      .catch(err => {
        if (typeof positionErr === 'function') {
          positionErr(err);
        }
      });
  }
};
