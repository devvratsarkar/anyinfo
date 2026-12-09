import React, {useEffect} from 'react';
import {View, Text, StyleSheet, Alert, TouchableOpacity} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useDispatch} from 'react-redux';
import {ActionTypes} from '../constants/actionTypes';
import {captureScreenLoader} from '../utils';
import {color} from '../constants/color';

const MORE_LIST = [
  {title: 'Account Detail', icon: 'person', redirect: 'Account Detail', color: '#3B82F6'},
  {title: 'Privacy', icon: 'lock', redirect: 'Privacy', color: '#8B5CF6'},
  {title: 'Terms & Conditions', icon: 'description', redirect: 'Terms And Condition', color: '#10B981'},
  {title: 'Logout', icon: 'logout', redirect: 'Logout', color: '#EF4444'},
];

export const MoreScreen = props => {
  const dispatch = useDispatch();

  const handleRouting = route => {
    if (route === 'Logout') {
      Alert.alert('Logout', 'Are you sure you want to logout?', [
        {text: 'Cancel', style: 'cancel'},
        {text: 'Logout', style: 'destructive', onPress: () => dispatch({type: ActionTypes.INITIATE_LOGOUT})},
      ]);
    } else {
      props.navigation.navigate(route);
    }
  };

  useEffect(() => {
    captureScreenLoader('More Screen Loaded', 'More Screen Loaded');
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>More</Text>
      </View>

      {/* Menu list */}
      <View style={styles.listCard}>
        {MORE_LIST.map((item, index) => (
          <TouchableOpacity
            key={`${item.title}-${index}`}
            style={[styles.row, index < MORE_LIST.length - 1 && styles.rowBorder]}
            onPress={() => handleRouting(item.redirect)}
            activeOpacity={0.7}>
            <View style={[styles.iconWrap, {backgroundColor: item.color + '18'}]}>
              <Icon name={item.icon} size={20} color={item.color} />
            </View>
            <Text style={[styles.rowTitle, item.redirect === 'Logout' && styles.logoutTxt]}>
              {item.title}
            </Text>
            {item.redirect !== 'Logout' && (
              <Icon name="chevron-right" size={20} color="#B0B8C8" />
            )}
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A2E',
  },
  listCard: {
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8EDF2',
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  rowTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: '#1A1A2E',
  },
  logoutTxt: {
    color: '#EF4444',
    fontWeight: '600',
  },
});
