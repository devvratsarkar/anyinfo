import React, {useCallback, useMemo, useRef} from 'react';
import {View, Text, StyleSheet} from 'react-native';
// import BottomSheet from '@gorhom/bottom-sheet';

const CustomBottomSheet = props => {
  // ref
  const bottomSheetRef = useRef();

  // variables
  const snapPoints = useMemo(() => ['30%', '100%'], []);

  // callbacks
  const handleSheetChanges = useCallback(index => {
    console.log('handleSheetChanges', index);
  }, []);

  const handleAnimate = (from, to) => {
    console.log(from, to);
  };
  // renders
  return (
    <View style={styles.container}>
      {/* <BottomSheet
        ref={bottomSheetRef}
        index={1}
        snapPoints={snapPoints}
        onAnimate={handleAnimate}
        onChange={handleSheetChanges}> */}
      <View style={styles.contentContainer}>{props.children}</View>
      {/* </BottomSheet> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // padding: 24,
  },
  contentContainer: {
    // flex: 1,
    // alignItems: 'center',
  },
});

export default CustomBottomSheet;
