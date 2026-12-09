import React, {useEffect} from 'react';
import {View, Text} from 'react-native';
import {useSelector} from 'react-redux';
import {createStructuredSelector} from 'reselect';
import {guestFlow} from '../../selectors/Login';
import {captureScreenLoader} from '../../utils';
import {RegisterScreen} from '../RegisterScreen';

const stateSelector = createStructuredSelector({
  guestFlow: guestFlow,
});

export const AccountInfoScreen = props => {
  useEffect(() => {
    captureScreenLoader('AccountInfoScreen', 'AccountInfoScreen');
  }, []);
  const {guestFlow} = useSelector(stateSelector);
  return guestFlow ? (
    <RegisterScreen update={false} navigation={props.navigation} />
  ) : (
    <RegisterScreen update={true} navigation={props.navigation} />
  );
};
