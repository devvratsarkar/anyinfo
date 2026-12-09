import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  PermissionsAndroid,
  Image,
  Touchable,
  FlatList,
} from 'react-native';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
// remove PROVIDER_GOOGLE import if not using Google Maps
import Geolocation from 'react-native-geolocation-service';
import {SafeAreaView} from 'react-native-safe-area-context';
import {TEXT} from '../constants/text';
import {GooglePlacesAutocomplete} from 'react-native-google-places-autocomplete';
import VALUES from '../constants/values';
import {MAP_IMAGES, MenuList} from '../constants/images';
import {
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native-gesture-handler';
import {Chip} from 'react-native-elements';
import {CustomCard} from '../components/Card';
import {useDispatch, useSelector} from 'react-redux';
import {Card} from 'react-native-elements';
import CustomBottomSheet from '../components/BottomSheet';
import {color} from '../constants/color';
import {BottomSheetFlatList, BottomSheetScrollView} from '@gorhom/bottom-sheet';
import {SearchBar} from 'react-native-elements';
import {BottomSheetCard} from '../components/BottomSheetCard';
import {
  captureCustomEvent,
  captureScreenLoader,
  captureSearch,
  LOCATION_OPTIONS,
  showLocationError,
  validateStr,
} from '../utils';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import {
  isNearbyFound,
  nearbyDetails,
  getNearbyErrorMessage,
  isLoading,
  isNearbyError,
  getNextPageToken,
  bookmarkData,
} from '../selectors/Nearby';
import {ActionTypes} from '../constants/actionTypes';
import {createStructuredSelector} from 'reselect';
import {getToken, getTokenType, guestFlow} from '../selectors/Login';
import Loader from '../components/Loader';
import {Platform} from 'react-native';

const DEFAULT_REGION = {
  latitude: 23.23424,
  longitude: -123.34234,
  latitudeDelta: 0.015,
  longitudeDelta: 0.0121,
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: color.dull_white,
    flex: 1,
  },
  map: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  mainContainer: {
    flex: 1,
  },
  searchContainer: {},
  mapContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
});

const stateSelector = createStructuredSelector({
  isNearbyFound: isNearbyFound,
  nearbyDetails: nearbyDetails,
  getNearbyErrorMessage: getNearbyErrorMessage,
  isLoading: isLoading,
  isNearbyError: isNearbyError,
  getToken: getToken,
  getTokenType: getTokenType,
  getNextPageToken: getNextPageToken,
  bookmarkData: bookmarkData,
  guestFlow: guestFlow,
});

export const MapScreen = props => {
  const [lat, setLat] = useState(null);
  const [lng, setLng] = useState(null);
  const [search, setSearch] = useState('');
  const [menuList, setMenuList] = useState([]);
  const {
    isNearbyError,
    nearbyDetails,
    getNearbyErrorMessage,
    isLoading,
    isNearbyFound,
    getToken,
    getTokenType,
    getNextPageToken,
    bookmarkData,
    guestFlow,
  } = useSelector(stateSelector);

  const nearbyItems = Array.isArray(nearbyDetails) ? nearbyDetails : [];
  const latitude = Number.isFinite(Number(lat)) ? Number(lat) : DEFAULT_REGION.latitude;
  const longitude = Number.isFinite(Number(lng)) ? Number(lng) : DEFAULT_REGION.longitude;

  const dispatch = useDispatch();

  const gotPosition = position => {
    console.log('position', position);
    setLat(position.coords.latitude);
    setLng(position.coords.longitude);
  };

  const postionErr = err => {
    console.log('err: ', err);
    showLocationError();
  };

  useEffect(() => {
    captureScreenLoader('Map Screen Loaded', 'Map Screen Loaded');
    setMenuList(MenuList);
    fetchCurrentLocation();
    dispatch({
      type: ActionTypes.RESET_NEARBY,
    });
  }, []);

  const fetchCurrentLocation = () => {
    if (Platform.OS === 'android') {
      PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      )
        .then(status => {
          if (status === PermissionsAndroid.RESULTS.GRANTED) {
            Geolocation.getCurrentPosition(
              gotPosition,
              postionErr,
              LOCATION_OPTIONS,
            );
          } else {
            postionErr({
              code: 1,
              message: 'Location permission denied',
            });
          }
        })
        .catch(err => {
          postionErr(err);
        });
    } else {
      Promise.resolve(Geolocation.requestAuthorization('whenInUse'))
        .then(status => {
          if (status === 'granted') {
            Geolocation.getCurrentPosition(
              gotPosition,
              postionErr,
              LOCATION_OPTIONS,
            );
          } else {
            postionErr({
              code: 1,
              message: 'Location permission denied',
            });
          }
        })
        .catch(err => {
          postionErr(err);
        });
    }
  };

  const currentLocationCallback = () => {
    fetchCurrentLocation();
  };

  const updateSearch = t => {
    const searchList = MenuList.filter(
      item => item.title.toLowerCase() === t.toLowerCase(),
    );
    if (validateStr(t)) {
      if (searchList.length > 0) {
        setMenuList(searchList);
      } else {
        setMenuList([{title: t}]);
      }
    } else {
      setMenuList(MenuList);
    }
    setSearch(t);
    captureSearch(t);
  };
  const handleSearch = item => {
    console.log(item);
    setSearch(item);
    if (validateStr(lat) && validateStr(lng)) {
      dispatch({
        type: ActionTypes.INITIATE_GET_NEARBY_DATA,
        payload: {
          accessToken: getToken,
          tokenType: getTokenType,
          guestFlow: guestFlow,
          data: {location: '' + lat + ',' + lng, keyword: item},
        },
      });
    } else {
      console.log('Error IN Lat ANd Lng');
    }
  };

  const getNextSlotOfData = e => {
    console.log('LAST PAGE REACHED');
    dispatch({
      type: ActionTypes.INITIATE_GET_NEXT_NEARBY_DATA,
      payload: {
        accessToken: getToken,
        tokenType: getTokenType,
        initialData: nearbyDetails,
        guestFlow: guestFlow,

        data: {
          location: '' + lat + ',' + lng,
          keyword: search,
          next_page_token: getNextPageToken,
        },
      },
    });
  };

  const proceedForCalling = placeId => {
    captureCustomEvent('calling', {type: 'user clicked on calling'});

    dispatch({
      type: ActionTypes.INITITATE_PROCEED_FOR_CALL,
      payload: {
        data: {place_id: placeId},
        accessToken: getToken,
        tokenType: getTokenType,
        guestFlow: guestFlow,
      },
    });
  };

  const proceedForBookmark = place => {
    captureCustomEvent('bookark', {type: 'user clicked on bookmark'});

    const request = {
      ...place,
      bookmark: !place.bookmark,
    };
    console.log('request', request);
    dispatch({
      type: ActionTypes.INITITATE_PROCEED_FOR_BOOKMARK,
      payload: {
        data: request,
        accessToken: getToken,
        tokenType: getTokenType,
        guestFlow: guestFlow,
      },
    });
  };

  const loadMarker = (lat, lng) => {
    const nextLat = Number(lat);
    const nextLng = Number(lng);

    if (!Number.isFinite(nextLat) || !Number.isFinite(nextLng)) {
      return;
    }

    setLat(nextLat);
    setLng(nextLng);
  };

  const handleMarkerDragging = coor => {
    const nextLat = Number(coor?.latitude);
    const nextLng = Number(coor?.longitude);

    if (!Number.isFinite(nextLat) || !Number.isFinite(nextLng)) {
      return;
    }

    setLat(nextLat);
    setLng(nextLng);
  };

  return (
    <View style={styles.container}>
      {isLoading && <Loader isLoading={isLoading} />}
      <View style={styles.mapContainer}>
        <MapView
          provider={PROVIDER_GOOGLE} // remove if not using Google Maps
          style={styles.map}
          onPress={e => handleMarkerDragging(e.nativeEvent.coordinate)}
          region={{
            ...DEFAULT_REGION,
            latitude,
            longitude,
          }}>
          {Number.isFinite(Number(lat)) && Number.isFinite(Number(lng)) && (
            <Marker
              coordinate={{
                latitude,
                longitude,
              }}
              draggable
              onDragEnd={e => handleMarkerDragging(e.nativeEvent.coordinate)}
            />
          )}
        </MapView>
      </View>

      <View style={{flex: 1}}>
        <View style={styles.searchContainer}>
          <SearchBar
            placeholder="Search Any Information"
            onChangeText={updateSearch}
            lightTheme={true}
            round={true}
            value={search}
          />
        </View>
        <View
          style={{
            // flex: 1,
            height: hp('10%'),

            marginVertical: VALUES.miniVerticalMargin,
          }}>
          <FlatList
            horizontal={true}
            data={menuList}
            keyExtractor={(item, index) => `${item.title}-${index}`}
            renderItem={({item}) => (
              <View
                style={{
                  marginRight: VALUES.miniHorizontalMargin,
                  // marginVertical: VALUES.miniVerticalMargin,
                }}>
                <Chip
                  onPress={() => handleSearch(item.title)}
                  titleStyle={{fontFamily: VALUES.boldFont}}
                  title={item.title.toUpperCase()}
                />
              </View>
            )}
          />
        </View>
      </View>
      <View
        style={{
          // backgroundColor: 'red',
          height: hp('23%'),
          width: wp('100%'),
        }}>
        <FlatList
          horizontal={true}
          data={nearbyItems}
          keyExtractor={(item, index) => `${item.place_id || item.name}-${index}`}
          renderItem={props => (
            <BottomSheetCard
              {...props}
              proceedForCalling={proceedForCalling}
              proceedForBookmark={proceedForBookmark}
              loadMarker={loadMarker}
            />
          )}
          onEndReached={validateStr(getNextPageToken) && getNextSlotOfData}
        />
      </View>
    </View>
  );
};
