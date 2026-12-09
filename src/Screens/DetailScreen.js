import React, {useState, useEffect} from 'react';
import {ActivityIndicator, Text, View} from 'react-native';
import {
  captureCustomEvent,
  captureScreenLoader,
  fetchCurrentLocation,
  isEmptyObj,
  showLocationError,
  toTitleCase,
  validateStr,
} from '../utils';
import {useDispatch, useSelector} from 'react-redux';
import {ActionTypes} from '../constants/actionTypes';

import {
  isNearbyFound,
  nearbyDetails,
  getNearbyErrorMessage,
  isLoading,
  isNearbyError,
  getNextPageToken,
} from '../selectors/Nearby';
import {getToken, getTokenType, guestFlow} from '../selectors/Login';
import {getBookmarkDetails} from '../selectors/Bookmark';

import {createStructuredSelector} from 'reselect';
import {FlatList} from 'react-native';
import {CustomCard} from '../components/Card';
import {DetailCard} from '../components/Card/DetailCard';
import Loader from '../components/Loader';
import Empty from '../components/Empty';
import {color} from '../constants/color';

const stateSelector = createStructuredSelector({
  isNearbyFound: isNearbyFound,
  nearbyDetails: nearbyDetails,
  getNearbyErrorMessage: getNearbyErrorMessage,
  isLoading: isLoading,
  isNearbyError: isNearbyError,
  getToken: getToken,
  getTokenType: getTokenType,
  getNextPageToken: getNextPageToken,
  getBookmarkDetails: getBookmarkDetails,
  guestFlow: guestFlow,
});

export const DetailScreen = props => {
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const dispatch = useDispatch();
  const {
    isNearbyError,
    nearbyDetails,
    getNearbyErrorMessage,
    isLoading,
    isNearbyFound,
    getToken,
    getTokenType,
    getNextPageToken,
    getBookmarkDetails,
    guestFlow,
  } = useSelector(stateSelector);
  const bookmarkedIds = new Set(
    Array.isArray(getBookmarkDetails) ? getBookmarkDetails.map(b => b.place_id).filter(Boolean) : [],
  );
  const mergedNearby = Array.isArray(nearbyDetails)
    ? nearbyDetails.map(item => ({
        ...item,
        bookmark: bookmarkedIds.has(item.place_id),
      }))
    : [];
  const hasNearbyItems = mergedNearby.length > 0;
  const [locationFailed, setLocationFailed] = useState(false);
  const isWaitingForResults = !locationFailed && !isNearbyFound && !isNearbyError;
  const showLoader = isLoading || isWaitingForResults;
  const shouldShowEmpty = !showLoader && !hasNearbyItems && (isNearbyFound || isNearbyError);

  useEffect(() => {
    captureScreenLoader('Detail Screen', 'Detail Screen');
    dispatch({
      type: ActionTypes.IS_LOADING,
      status: true,
    });
    let header = props.route?.params?.title || 'Nearby';
    setTitle(header);
    props.navigation.setOptions({
      headerTitle: toTitleCase(header),
    });

    dispatch({
      type: ActionTypes.RESET_NEARBY,
    });

    fetchCurrentLocation(
      position => {
        setLocation(
          '' + position.coords.latitude + ',' + position.coords.longitude,
        );
      },
      err => {
        console.log(err);
        setLocationFailed(true);
        showLocationError();
      },
    );
  }, [props.navigation]);

  useEffect(() => {
    if (validateStr(location) && validateStr(title)) {
      dispatch({
        type: ActionTypes.INITIATE_GET_NEARBY_DATA,
        payload: {
          accessToken: getToken,
          tokenType: getTokenType,
          guestFlow: guestFlow,
          data: {location: location, keyword: title},
        },
      });
    }
  }, [location, title]);

  console.log(
    'isNearbyError,nearbyDetails,getNearbyErrorMessage,isLoading,isNearbyFound,getNextPageToken: ',
    isNearbyError,
    JSON.stringify(nearbyDetails),
    getNearbyErrorMessage,
    isLoading,
    isNearbyFound,
    getNextPageToken,
  );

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
          location: location,
          keyword: title,
          next_page_token: getNextPageToken,
        },
      },
    });
  };
  const proceedForCalling = placeId => {
    captureCustomEvent('Calling', {type: 'user click on calling'});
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
    captureCustomEvent('Bookmark', {type: 'user click on bookmark'});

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
        delete: !request.bookmark,
      },
    });
  };

  return (
    <View style={{flex: 1}}>
      {showLoader && (
        <Loader
          isLoading={showLoader}
          timeout={20000}
          onBackPress={() => props.navigation.goBack()}
        />
      )}
      {hasNearbyItems ? (
        <FlatList
          contentContainerStyle={{paddingTop: 12, paddingBottom: 16}}
          data={mergedNearby}
          renderItem={props => (
            <DetailCard
              {...props}
              proceedForCalling={proceedForCalling}
              proceedForBookmark={proceedForBookmark}
            />
          )}
          onEndReached={validateStr(getNextPageToken) && getNextSlotOfData}
          keyExtractor={(item, index) =>
            `${item.place_id || item.name}-${index}`
          }
        />
      ) : shouldShowEmpty ? (
        <Empty />
      ) : showLoader ? (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size="large" color={color.primary} />
        </View>
      ) : (
        <View style={{flex: 1}} />
      )}
    </View>
  );
};
