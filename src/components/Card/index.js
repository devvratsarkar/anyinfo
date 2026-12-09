import React from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';
import {Avatar} from 'react-native-elements';
import {Divider} from 'react-native-elements';
import {color} from '../../constants/color';
import {CALL_DIRECTION_ICON} from '../../constants/images';
import VALUES from '../../constants/values';
import Icon from 'react-native-vector-icons/FontAwesome';

export const CustomCard = () => {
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
            <Text style={styles.txt1}> Emergency No - Bmc</Text>
            <Text numberOfLines={3} style={styles.txt2}>
              {' '}
              Duis duis eiusmod Lorem irure fugiat minim commodo proident enim
              id adipisicing non et. Ea consequat minim in dolor culpa ad minim
              et. Non cillum nostrud ex aliqua labore cillum mollit elit laboris
              Lorem aliquip commodo sint.
            </Text>
            <Text style={styles.txt3}> 8879970286</Text>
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
            <Text style={styles.ratingTxt}>1.5 </Text>
            <Text style={styles.ratingBelowTxt}>Rating </Text>
          </View>
        </View>
        <View style={styles.detailContainer}>
          <View style={styles.openNowContainer}>
            <Text style={styles.openNowTxt}>OPEN NOW </Text>
            <Text style={styles.yesNoTxt}>Yes</Text>
          </View>
          <View style={styles.controlContainer}>
            <View style={styles.callContainer}>
              <Text style={styles.openNowTxt}>CALL </Text>
              <Image style={styles.img} source={CALL_DIRECTION_ICON.call} />
            </View>
            <View style={styles.directionContainer}>
              <Text style={styles.openNowTxt}>NAVIGATE </Text>
              <Image
                style={styles.img}
                source={CALL_DIRECTION_ICON.direction}
              />
            </View>
          </View>
        </View>
      </View>
      <View style={styles.controllerContainer}>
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
    padding: 5,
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
