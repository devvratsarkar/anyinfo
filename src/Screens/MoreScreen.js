import React, {useEffect} from 'react';
import {View, Text, StyleSheet, Alert} from 'react-native';
import {ListItem} from 'react-native-elements';
import {TouchableWithoutFeedback} from 'react-native-gesture-handler';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/FontAwesome';
import {useDispatch} from 'react-redux';
import {ActionTypes} from '../constants/actionTypes';
import {captureScreenLoader} from '../utils';
export const MoreScreen = props => {
  const dispatch = useDispatch();
  const moreList = [
    {
      title: 'Account Detail',
      icon: 'user',
      redirect: 'Account Detail',
    },
    {
      title: 'Privacy',
      icon: 'user-secret',
      redirect: 'Privacy',
    },
    {
      title: 'Terms And Condition',
      icon: 'handshake-o',
      redirect: 'Terms And Condition',
    },
    {title: 'Logout', icon: 'sign-out', redirect: 'Logout'},
  ];
  const handleRouting = route => {
    if (route === 'Logout') {
      Alert.alert('Alert', 'Are You Sure You Want To Logout ?', [
        {
          text: 'Cancel',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
        {
          text: 'OK',
          onPress: () => dispatch({type: ActionTypes.INITIATE_LOGOUT}),
        },
      ]);
    } else {
      props.navigation.navigate(route);
    }
  };

  useEffect(() => {
    captureScreenLoader('More Screen Loaded', 'More Screen Loaded');
  }, []);
  return (
    <SafeAreaView style={styles.profileContainer}>
      {moreList.map((item, index) => (
        <TouchableWithoutFeedback
          key={`${item.title}-${index}`}
          onPress={() => handleRouting(item.redirect)}>
          <ListItem bottomDivider>
            <Icon name={item.icon} />
            <ListItem.Content>
              <ListItem.Title>{item.title}</ListItem.Title>
            </ListItem.Content>
            <ListItem.Chevron />
          </ListItem>
        </TouchableWithoutFeedback>
      ))}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  profileContainer: {
    flex: 1,
  },
});
