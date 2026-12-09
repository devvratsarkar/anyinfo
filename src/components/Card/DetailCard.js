import React from 'react';
import {Alert, View, Text, StyleSheet, Image, Share} from 'react-native';
import {Avatar} from 'react-native-elements';
import {Divider} from 'react-native-elements';
import {color} from '../../constants/color';
import {CALL_DIRECTION_ICON} from '../../constants/images';
import VALUES from '../../constants/values';
import Icon from 'react-native-vector-icons/FontAwesome';
import {Touchable} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {TouchableWithoutFeedback} from 'react-native';
import {
  buildGoogleMapsDirectionsUrl,
  captureLogShare,
  getPlaceCoordinates,
  openMap,
} from '../../utils';
import {ActionTypes} from '../../constants/actionTypes';
import {getToken, getTokenType} from '../../selectors/Login';
import {createStructuredSelector} from 'reselect';

const stateSelector = createStructuredSelector({
  getToken: getToken,
  getTokenType: getTokenType,
});

export const DetailCard = props => {
  //   console.log(props);
  const coordinates = getPlaceCoordinates(props.item);
  const isOpen = props.item.opening_hours?.open_now ?? props.item.open_now;

  const onShare = async (title, message, url) => {
    try {
      const result = await Share.share({
        message: message,
        title: title,
        url: url,
      });
      if (result.action === Share.sharedAction) {
        captureLogShare(`sharing via ${result.activityType}`);

        if (result.activityType) {
          console.log('Inside Ac');
          // shared with activity type of result.activityType
        } else {
          console.log('Inside Ac#####');
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        console.log('Inside Acxcvxcvvc');
        // dismissed
      }
    } catch (error) {
      Alert.alert('Alert', error.message);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <View style={styles.cardContainer}>
        <View style={styles.contentContainer}>
          <Avatar
            size="large"
            rounded
            overlayContainerStyle={{backgroundColor: color.primary}}
            activeOpacity={0.7}
            icon={{name: 'user', type: 'font-awesome', color: 'white'}}
            containerStyle={{margin: VALUES.overAllMargin}}
          />
          <View style={styles.txtContainer}>
            <Text style={styles.txt1}> {props.item.name}</Text>
            <Text numberOfLines={3} style={styles.txt2}>
              {props.item.vicinity}
            </Text>
            {/* <Text style={styles.txt3}> {props.item.contactNo}</Text> */}
          </View>
          <Divider
            orientation="vertical"
            width={1}
            style={{
              marginVertical: VALUES.lowVerticalMargin,
              marginHorizontal: VALUES.miniHorizontalMargin,
            }}
          />
          <View style={styles.ratingContainer}>
            <Text style={styles.ratingTxt}>{props.item.km} </Text>
            <Text style={styles.ratingBelowTxt}>KM</Text>
          </View>
        </View>
        <View style={styles.detailContainer}>
          <View style={styles.openNowContainer}>
            <Text style={styles.openNowTxt}>OPEN NOW </Text>
            <Text style={styles.yesNoTxt}>
              {isOpen ? 'YES' : 'NO'}
            </Text>
          </View>

          <View style={styles.controlContainer}>
            <TouchableWithoutFeedback
              onPress={() => props.proceedForCalling(props.item.place_id)}>
              <View style={styles.callContainer}>
                <Text style={styles.openNowTxt}>CALL </Text>
                <Image style={styles.img} source={CALL_DIRECTION_ICON.call} />
              </View>
            </TouchableWithoutFeedback>
            <TouchableWithoutFeedback
              onPress={() =>
                openMap(
                  coordinates?.latitude,
                  coordinates?.longitude,
                  props.item.name,
                )
              }>
              <View style={styles.directionContainer}>
                <Text style={styles.openNowTxt}>NAVIGATE </Text>
                <Image
                  style={styles.img}
                  source={CALL_DIRECTION_ICON.direction}
                />
              </View>
            </TouchableWithoutFeedback>
          </View>
        </View>
      </View>
      <View style={styles.controllerContainer}>
        <TouchableWithoutFeedback
          onPress={() => props.proceedForBookmark(props.item)}>
          {props.favourite ? (
            <View
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Icon
                style={{marginHorizontal: VALUES.miniHorizontalMargin}}
                name="trash"
                color={color.black}
                size={20}
              />
              <Text style={styles.controlTxt1}> Delete </Text>
            </View>
          ) : (
            <View
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Icon
                style={{marginHorizontal: VALUES.miniHorizontalMargin}}
                name="heart"
                color={props.item.bookmark ? color.secondary : color.grey}
                size={20}
              />
              <Text style={styles.controlTxt1}> Like </Text>
            </View>
          )}
        </TouchableWithoutFeedback>
        <TouchableWithoutFeedback
          onPress={() =>
            onShare(
              props.item.name,
              props.item.name +
                '\n' +
                props.item.vicinity +
                '\n' +
                buildGoogleMapsDirectionsUrl(
                  coordinates?.latitude,
                  coordinates?.longitude,
                ),
            )
          }>
          <View
            style={{
              flex: 1,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Icon
              style={{marginHorizontal: VALUES.miniHorizontalMargin}}
              name="share-alt"
              color={color.black}
              size={20}
            />
            <Text style={styles.controlTxt2}> Share </Text>
          </View>
        </TouchableWithoutFeedback>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    marginHorizontal: VALUES.miniHorizontalMargin,
    marginVertical: VALUES.lowVerticalMargin,
  },
  cardContainer: {
    flex: 1,
    borderRadius: 15,
    backgroundColor: color.primary,
  },

  contentContainer: {
    flex: 1,
    flexDirection: 'row',
    // justifyContent: 'center',
    alignItems: 'center',
  },
  txtContainer: {
    flex: 1,
  },
  txt1: {
    color: color.secondary,
    fontFamily: 'Lato-Bold',
    fontWeight: '700',
    marginVertical: VALUES.miniVerticalMargin,
  },
  txt2: {
    color: color.dull_white,
    // fontWeight: '700',
    fontFamily: 'Lato-Regular',
    marginBottom: VALUES.miniVerticalMargin,
  },
  txt3: {
    color: color.dull_white,
    // fontWeight: '700',
    fontFamily: 'Lato-Regular',
    marginBottom: VALUES.miniVerticalMargin,
  },
  ratingContainer: {
    // flex: 1,
    alignItems: 'center',
    // justifyContent: 'center',
    padding: 2,
    // backgroundColor: 'red',
  },
  ratingTxt: {
    color: color.secondary,
    fontFamily: 'Lato Black',
    fontSize: VALUES.largeFontSize,
    lineHeight: VALUES.largeFontSize,
  },
  ratingBelowTxt: {
    color: color.dull_white,
    fontFamily: 'Lato-Regular',
    marginBottom: VALUES.miniVerticalMargin,
  },
  openNowContainer: {
    flex: 1,
    marginLeft: VALUES.miniHorizontalMargin,
    // marginHorizontal: VALUES.miniHorizontalMargin,
    marginVertical: VALUES.miniVerticalMargin,
    // alignItems: 'center',
  },
  callContainer: {
    flex: 1,
    marginVertical: VALUES.miniVerticalMargin,
    alignItems: 'center',

    // marginHorizontal: VALUES.miniHorizontalMargin,
  },
  directionContainer: {
    flex: 1,
    marginVertical: VALUES.miniVerticalMargin,

    // marginHorizontal: VALUES.miniHorizontalMargin,
    alignItems: 'center',
  },
  detailContainer: {
    flex: 1,

    padding: VALUES.overAllPadding,
    flexDirection: 'row',
    marginTop: VALUES.lowVerticalMargin,
  },
  openNowTxt: {
    color: color.dull_white,
    fontFamily: 'Lato-Bold',
    marginBottom: VALUES.miniVerticalMargin,
  },
  yesNoTxt: {
    color: 'green',
    fontFamily: 'Lato-Bold',
    fontWeight: '700',
    // alignSelf: 'center',
    marginHorizontal: VALUES.miniHorizontalMargin,
    marginBottom: VALUES.miniVerticalMargin,
  },
  controlContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  img: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
  controllerContainer: {
    height: '15%',
    flexDirection: 'row',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    backgroundColor: color.lime,
    marginHorizontal: VALUES.miniHorizontalMargin,
  },
  controlTxt1: {
    fontFamily: 'Lato Bold',
    color: color.secondary,
    fontWeight: '700',
  },
  controlTxt2: {
    fontFamily: 'Lato Bold',
    color: color.secondary,
    fontWeight: '700',
  },
});
