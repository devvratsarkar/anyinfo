/* eslint-disable prettier/prettier */
import React from 'react';
import {View} from 'react-native';
import {color} from '../../constants/color';
import {LandingScreen} from './LandingScreen';
export const Landing = props => {
  return (
    <View style={{flex: 1, backgroundColor: color.primary}}>
      {props.children}
    </View>
  );
};