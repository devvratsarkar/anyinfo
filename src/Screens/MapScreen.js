import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  PermissionsAndroid,
  Image,
  FlatList,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import Geolocation from 'react-native-geolocation-service';
import {SafeAreaView} from 'react-native-safe-area-context';
import {MAP_IMAGES, MenuList} from '../constants/images';
import {useDispatch, useSelector} from 'react-redux';
import {color} from '../constants/color';
import {BottomSheetCard} from '../components/BottomSheetCard';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
  captureCustomEvent,
  captureScreenLoader,
  captureSearch,
  LOCATION_OPTIONS,
  showLocationError,
  validateStr,
} from '../utils';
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
    flex: 1,
  },
  map: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  mapContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  overlay: {
    flex: 1,
  },
  topCard: {
    marginHorizontal: 12,
    marginTop: 4,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F6F9',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1A1A2E',
    padding: 0,
    margin: 0,
  },
  chipsRow: {
    paddingLeft: 2,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: color.primary,
    borderColor: color.primary,
  },
  chipTxt: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  chipTxtActive: {
    color: '#FFFFFF',
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 12,
    left: 0,
    right: 0,
    paddingVertical: 8,
  },
  bottomList: {
    paddingHorizontal: 12,
    paddingBottom: 8,
    paddingTop: 8,
    alignItems: 'flex-start',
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

      {/* Full-screen map */}
      <View style={styles.mapContainer}>
        <MapView
          provider={PROVIDER_GOOGLE}
          style={styles.map}
          onPress={e => handleMarkerDragging(e.nativeEvent.coordinate)}
          region={{...DEFAULT_REGION, latitude, longitude}}>
          {Number.isFinite(Number(lat)) && Number.isFinite(Number(lng)) && (
            <Marker
              coordinate={{latitude, longitude}}
              draggable
              onDragEnd={e => handleMarkerDragging(e.nativeEvent.coordinate)}
            />
          )}
        </MapView>
      </View>

      {/* Overlay UI */}
      <SafeAreaView style={styles.overlay} edges={['top', 'bottom']}>
        {/* Search + chips floating card */}
        <View style={styles.topCard}>
          <View style={styles.searchRow}>
            <Ionicons name="search" size={18} color={color.primary} style={{marginRight: 8}} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search nearby places..."
              placeholderTextColor="#94A3B8"
              value={search}
              onChangeText={updateSearch}
              returnKeyType="search"
              onSubmitEditing={() => search && handleSearch(search)}
            />
            {search.length > 0 && (
              <TouchableOpacity onPress={() => updateSearch('')} style={{marginLeft: 6}}>
                <Ionicons name="close-circle" size={18} color="#94A3B8" />
              </TouchableOpacity>
            )}
          </View>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={menuList}
            keyExtractor={(item, index) => `${item.title}-${index}`}
            contentContainerStyle={styles.chipsRow}
            renderItem={({item}) => {
              const isActive = search.toLowerCase() === item.title.toLowerCase();
              return (
                <TouchableOpacity
                  style={[styles.chip, isActive && styles.chipActive]}
                  onPress={() => handleSearch(item.title)}>
                  <Text style={[styles.chipTxt, isActive && styles.chipTxtActive]}>
                    {item.title.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
        </View>

      </SafeAreaView>

      {/* Bottom result cards — absolutely pinned to bottom */}
      {nearbyItems.length > 0 && (
        <View style={styles.bottomContainer}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={nearbyItems}
            keyExtractor={(item, index) => `${item.place_id || item.name}-${index}`}
            contentContainerStyle={styles.bottomList}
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
      )}
    </View>
  );
};
