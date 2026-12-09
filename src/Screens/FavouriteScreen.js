import React, {useEffect, useState, useCallback} from 'react';
import {FlatList} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {CustomCard} from '../components/Card';
import {useDispatch, useSelector} from 'react-redux';
import {ActionTypes} from '../constants/actionTypes';
import {createStructuredSelector} from 'reselect';
import {getToken, getTokenType, guestFlow} from '../selectors/Login';
import {
  isLoading,
  isBookmarkFound,
  isBookmarkError,
  getBookmarkDetails,
  getBookmarkMessage,
} from '../selectors/Bookmark';
import {DetailCard} from '../components/Card/DetailCard';
import Loader from '../components/Loader';
import {Alert} from 'react-native';
import {bookmarkData} from '../selectors/Nearby';
import Empty from '../components/Empty';
import {useIsFocused} from '@react-navigation/native';
import {captureCustomEvent} from '../utils';

const stateSelector = createStructuredSelector({
  getToken: getToken,
  getTokenType: getTokenType,
  isLoading: isLoading,
  isBookmarkFound: isBookmarkFound,
  isBookmarkError: isBookmarkError,
  getBookmarkDetails: getBookmarkDetails,
  getBookmarkMessage: getBookmarkMessage,
  guestFlow: guestFlow,
});

export const FavouriteScreen = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const {
    getToken,
    getTokenType,
    isLoading,
    isBookmarkFound,
    isBookmarkError,
    getBookmarkDetails,
    getBookmarkMessage,
    guestFlow,
  } = useSelector(stateSelector);

  useEffect(() => {
    dispatch({
      type: ActionTypes.INITIATE_GET_BOOKMARKS,
      payload: {
        accessToken: getToken,
        tokenType: getTokenType,
        guestFlow: guestFlow,
      },
    });
  }, [isFocused]);

  console.log(
    'getToken,getTokenType,isLoading,isBookmarkFound,isBookmarkError,getBookmarkDetails,getBookmarkMessage,: ',
    getToken,
    getTokenType,
    isLoading,
    isBookmarkFound,
    isBookmarkError,
    getBookmarkDetails,
    getBookmarkMessage,
  );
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
    captureCustomEvent('bookmark', {type: 'bookmark of place is click'});
    const request = {
      ...place,
      bookmark: false,
    };
    console.log('request', request);

    Alert.alert('Alert', 'Are you sure you want to delete.', [
      {
        text: 'Cancel',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
      {
        text: 'OK',
        onPress: () => {
          dispatch({
            type: ActionTypes.INITITATE_PROCEED_FOR_BOOKMARK,
            payload: {
              data: request,
              accessToken: getToken,
              tokenType: getTokenType,
              guestFlow: guestFlow,
              delete: true,
            },
          });
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#F7F8FA'}}>
      {isLoading && <Loader isLoading={isLoading} />}
      {getBookmarkDetails && getBookmarkDetails.length > 0 ? (
        <FlatList
          data={getBookmarkDetails}
          renderItem={props => (
            <DetailCard
              {...props}
              favourite={true}
              proceedForCalling={proceedForCalling}
              proceedForBookmark={proceedForBookmark}
            />
          )}
          keyExtractor={(item, index) =>
            `${item.place_id || item.name}-${index}`
          }
        />
      ) : (
        <Empty />
      )}
      {/* <CustomCard /> */}
    </SafeAreaView>
  );
};

