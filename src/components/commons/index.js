/* eslint-disable prettier/prettier */
import React from 'react';
import {
  Text,
  View,
  StyleSheet,
  Image,
  TouchableWithoutFeedback,
  TextInput,
  Dimensions,
} from 'react-native';
import {color} from '../../constants/color';
import {ARROWS, BUILDING, LOGO} from '../../constants/images';
import VALUES from '../../constants/value';
var {height, width} = Dimensions.get('window');
export const ButtonWrapper = props => {
  const {
    extraSpace,
    transparent,
    text,
    handleButtonClk,
    showForward,
    showBackward,
  } = props;
  return (
    <View
      style={[
        styles.container,

        extraSpace ? styles.extraHorizontalMargin : styles.lowHorizontalMargin,
      ]}>
      <TouchableWithoutFeedback onPress={handleButtonClk}>
        <View
          style={[
            styles.insideContainer,
            transparent
              ? styles.transparentBackground
              : styles.yellowBackGround,
            extraSpace
              ? styles.extraVerticalPadding
              : styles.lowVerticalPadding,
          ]}>
          {showBackward && (
            <Image style={styles.backwardArrow} source={ARROWS.backArrow} />
          )}
          <Text
            style={[
              styles.mainText,
              transparent ? styles.yellowFont : styles.primaryFont,
            ]}>
            {text}
          </Text>
          {showForward && (
            <Image
              style={styles.forwardArrow}
              source={transparent ? ARROWS.goldenArrow : ARROWS.forwardArrow}
            />
          )}
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

export const LogoWrapper = props => {
  return (
    <View style={styles.logoContainer}>
      <Image style={styles.logo} source={LOGO} />
    </View>
  );
};

export const InputWrapper = props => {
  const {
    showText,
    showLeftImage,
    showDivider,
    text,
    leftImageSource,
    rightImageSource,
    showRightImage,
    isFocus,
    maxLength,
    isPassword,
    onChangeHandler,
    keyboardType,
    placeholder,
    value,
    onRightIconClickHandler,
    onLeftIconClickHandler,
  } = props;
  return (
    <View style={styles.textContainer}>
      <View style={styles.insideTextContainer}>
        <TouchableWithoutFeedback onPress={onLeftIconClickHandler}>
          <View style={styles.labelWithDivider}>
            {showText ? (
              <Text style={[styles.inputLabelText, styles.labelDividerSign]}>
                {text}
              </Text>
            ) : (
              showLeftImage && (
                <Image style={styles.labelImage} source={leftImageSource} />
              )
            )}
            {/* {(showText || showLeftImage) && (
            <Text style={styles.labelDivider}> | </Text>
          )} */}
          </View>
        </TouchableWithoutFeedback>

        <TextInput
          onChangeText={onChangeHandler}
          secureTextEntry={isPassword}
          style={styles.inputType}
          autoFocus={isFocus}
          placeholder={placeholder}
          value={value}
          maxLength={maxLength}
          keyboardType={keyboardType ? keyboardType : 'default'}
        />

        {showRightImage && (
          <TouchableWithoutFeedback onPress={onRightIconClickHandler}>
            <View style={styles.labelWithDivider}>
              <Image style={styles.labelImage} source={rightImageSource} />
            </View>
          </TouchableWithoutFeedback>
        )}
      </View>
    </View>
  );
};
export const BuildingWrapper = props => {
  return (
    <View style={styles.bldContainer}>
      <Image style={styles.bldImage} source={BUILDING} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bldContainer: {
    flex: 1,
    // alignContent: 'flex-start',
    // marginVertical: 100,
    justifyContent: 'flex-end',
    // alignItems: 'flex-end',
    // backgroundColor: 'red',
  },
  bldImage: {
    resizeMode: 'contain',
    // alignItems: 'flex-end',
  },
  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  extraHorizontalMargin: {
    marginHorizontal: VALUES.extraHorizontalMargin,
  },
  lowHorizontalMargin: {
    marginHorizontal: VALUES.lowHorizontalMargin,
  },
  extraVerticalMargin: {
    paddingVertical: VALUES.extraVerticalMargin,
  },
  lowVerticalMargin: {
    paddingVertical: VALUES.lowVerticalMargin,
  },

  extraHorizontalPadding: {
    marginHorizontal: VALUES.extraHorizontalPadding,
  },
  lowHorizontalPadding: {
    marginHorizontal: VALUES.lowHorizontalPadding,
  },
  extraVerticalPadding: {
    paddingVertical: VALUES.extraVerticalPadding,
  },
  lowVerticalPadding: {
    paddingVertical: VALUES.lowVerticalPadding,
  },
  insideContainer: {
    // flex: 1,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  yellowBackGround: {
    backgroundColor: color.secondary,
    borderRadius: VALUES.ovalBorderRadius,
    padding: VALUES.overAllPadding,
  },
  transparentBackground: {
    backgroundColor: color.transparent,
    borderColor: color.secondary,
    borderWidth: VALUES.borderWidth,
    borderRadius: VALUES.ovalBorderRadius,
    // paddingVertical: VALUES.extraHorizontalPadding,
  },
  mainText: {
    fontFamily: VALUES.boldFont,
    fontSize: VALUES.smallFontSize,
    // marginVertical: 20,
  },
  yellowFont: {
    color: VALUES.yellowFontColor,
  },
  primaryFont: {
    color: VALUES.primaryFontColor,
  },
  forwardArrow: {
    height: VALUES.forwardArrowImageHeight,
    width: VALUES.forwardArrowImageWidth,
    resizeMode: 'contain',
  },
  backwardArrow: {
    height: VALUES.forwardArrowImageHeight,
    width: VALUES.forwardArrowImageWidth,
    resizeMode: 'contain',
  },
  logo: {
    resizeMode: 'contain',
    // height: VALUES.logoHeight,
    // width: VALUES.logoWidth,
  },
  textContainer: {
    // width: '100%',
    // // height: '20%',
    flex: 1,
    borderRadius: VALUES.inputBorderRadius,
    backgroundColor: color.dull_white,
    // padding: VALUES.overAllPadding,
    margin: VALUES.overAllMargin,
  },
  insideTextContainer: {
    flexDirection: 'row',
    // justifyContent: 'space-between',
  },
  labelWithDivider: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: VALUES.overAllPadding,
    margin: VALUES.overAllMargin,
  },
  inputLabelText: {
    fontFamily: VALUES.boldFont,
    fontSize: VALUES.defaultFontSize,
    color: VALUES.primaryFontColor,
    padding: VALUES.overAllPadding,
    // margin: VALUES.overAllMargin,
  },
  labelImage: {
    // height: VALUES.fullHeight,
    // width: VALUES.fullWidth,
    resizeMode: 'cover',
    padding: VALUES.overAllPadding,
    // margin: VALUES.overAllMargin,
  },
  inputType: {
    fontSize: VALUES.defaultFontSize,
    fontFamily: VALUES.boldFont,
    width: '70%',
    color: VALUES.primaryFontColor,
    padding: VALUES.overAllPadding,
  },
  labelDivider: {
    fontFamily: VALUES.boldFont,
    fontSize: VALUES.defaultFontSize,
    color: VALUES.primaryFontColor,
  },
  labelDividerSign: {
    borderRightWidth: 2,
    borderColor: color.primary,
  },
});
