/* eslint-disable prettier/prettier */

/* eslint-disable semi */
/* eslint-disable prettier/prettier */
/* eslint-disable no-lone-blocks */
/* eslint-disable prettier/prettier */
/* eslint-disable jsx-quotes */
/* eslint-disable prettier/prettier */
/* eslint-disable comma-dangle */
/* eslint-disable quotes */
/* eslint-disable react-native/no-inline-styles */
/* eslint-disable prettier/prettier */
/* eslint-disable no-unused-vars */
/* eslint-disable react/self-closing-comp */
/* eslint-disable prettier/prettier */
import React, {useEffect} from 'react';
import 'react-native-gesture-handler';
import {ScrollView, TouchableOpacity} from 'react-native-gesture-handler';
import {View, Text, StyleSheet, Image, ActivityIndicator} from 'react-native';
import {useDispatch} from 'react-redux';

import VALUES from '../constants/values';
import {SafeAreaView} from 'react-native-safe-area-context';
import {captureAppOpen} from '../utils';
import {ActionTypes} from '../constants/actionTypes';

export const SplashScreen = props => {
  const dispatch = useDispatch();

  useEffect(() => {
    captureAppOpen();
    const timer = setTimeout(() => {
      dispatch({type: ActionTypes.INITIATE_SKIP, payload: 'GUEST'});
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={[styles.container]}>
      <View style={{flex: 1}}>
        <View style={styles.logoContainer}>
          <Image
            style={styles.LogoImage}
            source={require('../../assets/images/any.png')}
          />
        </View>
      </View>
      <View style={styles.animContainer}>
        <ActivityIndicator color="#1e90ff" size="large" />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginVertical: VALUES.lowVerticalMargin,
  },
  LogoImage: {
    width: 250,
    height: 250,
    resizeMode: 'contain',
    marginHorizontal: VALUES.extraHorizontalMargin,
    marginVertical: VALUES.lowVerticalMargin,
    alignSelf: 'center',
  },
  animContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // alignSelf: 'center',
    // backgroundColor: 'pink',
  },
  logoContainer: {
    flex: 1,
    // backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
