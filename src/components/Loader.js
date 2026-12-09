import React, {useState, useEffect} from 'react';
import {Modal, StyleSheet, View, useWindowDimensions} from 'react-native';

import LottieView from 'lottie-react-native';

const Loader = props => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLaidOut, setIsLaidOut] = useState(false);
  const window = useWindowDimensions();
  const toggleOverlay = val => {
    setIsVisible(false);
  };

  useEffect(() => {
    const timer = setTimeout(() => toggleOverlay(false), props.timeout || 8000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setIsVisible(props.isLoading);
  }, [props.isLoading]);

  useEffect(() => {
    if (!isVisible) {
      setIsLaidOut(false);
    }
  }, [isVisible]);

  // Android can lay out the first modal frame at a smaller size, which would
  // draw the box in the top-left corner before it jumps to the center.
  const onContainerLayout = e => {
    const {width, height} = e.nativeEvent.layout;
    if (width >= window.width * 0.9 && height >= window.height * 0.5) {
      setIsLaidOut(true);
    }
  };

  return (
    <Modal
      visible={isVisible}
      transparent
      onRequestClose={props.onBackPress || (() => console.log('back press'))}>
      <View style={styles.container} onLayout={onContainerLayout}>
        {isLaidOut && (
          <View style={styles.box}>
            <View style={styles.animation}>
              <LottieView
                source={require('../../assets/lottie/anyinfo_loader.json')}
                style={{width: '100%', height: '100%'}}
                autoPlay
                loop
              />
            </View>
          </View>
        )}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, .4)',
  },
  box: {
    backgroundColor: 'white',
    borderRadius: 30,
    padding: 10,
    elevation: 2,
    shadowColor: 'rgba(0, 0, 0, .3)',
    shadowOffset: {width: 0, height: 1},
    shadowRadius: 4,
  },
  animation: {
    height: 120,
    width: 120,
    borderRadius: 20,
  },
});

export default Loader;
