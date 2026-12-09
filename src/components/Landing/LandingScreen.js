/* eslint-disable prettier/prettier */
import React from 'react';
import {View, Text} from 'react-native';
import {SvgXml} from 'react-native-svg';
import {Landing} from '.';
import VALUES from '../../constants/value';
import {
  BuildingWrapper,
  ButtonWrapper,
  InputWrapper,
  LogoWrapper,
} from '../commons';
import {LandingScreenDataSample} from './dataSample';

export const LandingScreen = props => {
  return (
    <View style={{flex: 1, backgroundColor: VALUES.white}}>
      {props.children}
    </View>
  );
};
