import React, {useState, useEffect} from 'react';
import {View, Text} from 'react-native';
import {Button, Overlay} from 'react-native-elements';

import LottieView from 'lottie-react-native';
import {LoaderLottie} from '../constants/images';

const Empty = props => {
  const [isVisible, setIsVisible] = useState(false);
  const toggleOverlay = val => {
    setIsVisible(false);
  };

  useEffect(() => {
    setTimeout(() => toggleOverlay(false), 20000);
  }, []);

  useEffect(() => {
    setIsVisible(props.isLoading);
  }, [props.isLoading]);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      {/* <Button title="Loading Please Wait." onPress={toggleOverlay} /> */}

      <View
        style={{
          height: 160,
          width: 360,
        }}>
        <LottieView
          source={require('../../assets/lottie/empty.json')}
          style={{width: '100%', height: '100%'}}
          autoPlay
          loop
        />
      </View>
      <Text> Nothing found ! </Text>
    </View>
  );
};

export default Empty;
