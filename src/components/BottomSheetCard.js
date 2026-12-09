import React, {useState} from 'react';
import {Alert, View, Text, StyleSheet, Image, Share} from 'react-native';
import {Avatar} from 'react-native-elements';
import {Card} from 'react-native-elements';
import {Divider} from 'react-native-elements';
import {Button} from 'react-native-elements';
import {ButtonGroup} from 'react-native-elements';
import {color} from '../constants/color';
import VALUES from '../constants/values';
import Icon from 'react-native-vector-icons/FontAwesome';
import {TouchableWithoutFeedback} from 'react-native';
import {
  buildGoogleMapsDirectionsUrl,
  getPlaceCoordinates,
  openMap,
} from '../utils';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export const BottomSheetCard = props => {
  const [selectedIndex, setSelectedIndex] = useState(2);
  const coordinates = getPlaceCoordinates(props.item);

  const updateIndex = index => {
    setSelectedIndex(index);
  };
  const onShare = async (title, message, url) => {
    try {
      const result = await Share.share({
        message: message,
        title: title,
        url: url,
      });
      if (result.action === Share.sharedAction) {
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
    // <TouchableWithoutFeedback
    //   onPress={() =>
    //     props.loadMarker(props.item.geometry.lat, props.item.geometry.lng)
    //   }>
    <View style={styles.container}>
      {/* <Card> */}
      {/* <Card.Title>Emergency</Card.Title>
        <Card.Divider></Card.Divider> */}
      <View
        style={{
          width: wp('100%'),

          flexDirection: 'row',
        }}>
        <View>
          <Avatar
            size="large"
            rounded
            overlayContainerStyle={{backgroundColor: color.primary}}
            activeOpacity={0.2}
            icon={{name: 'user', type: 'font-awesome', color: 'white'}}
            containerStyle={{
              margin: VALUES.overAllMargin,
              marginTop: VALUES.extraVerticalMargin,
            }}
          />
        </View>
        <Divider
          style={{marginVertical: VALUES.miniVerticalMargin}}
          orientation={'vertical'}
          width={2}></Divider>
        <View
          style={{
            flex: 1,
            marginHorizontal: VALUES.miniHorizontalMargin,
          }}>
          <Text
            numberOfLines={2}
            ellipsizeMode={'tail'}
            style={{
              fontFamily: VALUES.boldFont,
              color: color.secondary,
              marginVertical: VALUES.miniVerticalMargin,
            }}>
            {props.item.name}
          </Text>
          <Text
            numberOfLines={2}
            ellipsizeMode={'tail'}
            style={{
              fontFamily: 'Lato-Bold',
            }}>
            {props.item.vicinity}
          </Text>

          <View
            style={{
              width: wp('70%'),

              height: hp('10%'),
            }}>
            <View
              style={{
                flex: 1,
                flexDirection: 'row',
                justifyContent: 'space-around',
                marginVertical: VALUES.miniVerticalMargin,
              }}>
              <Component1
                proceedForCalling={() =>
                  props.proceedForCalling(props.item.place_id)
                }
              />
              <Component3
                openMaps={() =>
                  openMap(
                    coordinates?.latitude,
                    coordinates?.longitude,
                    props.item.name,
                  )
                }
              />
              <Component2
                proceedForBookmark={() => props.proceedForBookmark(props.item)}
                bookmark={props.item.bookmark}
              />
              <Component4
                openShare={() =>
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
                }
              />
            </View>
          </View>
        </View>
      </View>
      {/* </Card> */}
    </View>
    // </TouchableWithoutFeedback>
  );
};

const Component1 = props => (
  <TouchableWithoutFeedback onPress={props.proceedForCalling}>
    <View style={{alignItems: 'center'}}>
      <Icon name="phone" color={color.primary} size={24} />
      <Text>Call</Text>
    </View>
  </TouchableWithoutFeedback>
);
const Component2 = props => (
  <TouchableWithoutFeedback onPress={props.proceedForBookmark}>
    <View style={{alignItems: 'center'}}>
      <Icon
        name="heart"
        color={props.bookmark ? color.secondary : color.grey}
        size={24}
      />
      <Text>Like</Text>
    </View>
  </TouchableWithoutFeedback>
);
const Component3 = props => (
  <TouchableWithoutFeedback onPress={props.openMaps}>
    <View style={{alignItems: 'center'}}>
      <Icon name="compass" color={color.black} size={24} />
      <Text>Navigate</Text>
    </View>
  </TouchableWithoutFeedback>
);
const Component4 = props => (
  <TouchableWithoutFeedback onPress={props.openShare}>
    <View style={{alignItems: 'center'}}>
      <Icon name="share-alt" color={color.black} size={24} />
      <Text>Share</Text>
    </View>
  </TouchableWithoutFeedback>
);

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    width: wp('100%'),
    backgroundColor: color.dull_white,
    borderColor: color.secondary,
    borderWidth: 2,
    borderTopEndRadius: 30,
    borderTopLeftRadius: 30,
    // padding: 30,
    // backgroundColor: 'red',
    // marginRight: VALUES.miniHorizontalMargin,
  },
  image: {
    width: 100,
    height: 100,
  },
});
