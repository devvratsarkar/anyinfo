import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import VALUES from '../constants/values';
import {color} from '../constants/color';

import Icon from 'react-native-vector-icons/FontAwesome';

export function CustomTabs({state, descriptors, navigation}) {
  const focusedOptions = descriptors[state.routes[state.index].key].options;

  if (focusedOptions.tabBarVisible === false) {
    return null;
  }

  return (
    <View
      style={{
        flexDirection: 'row',
        padding: 10,
        backgroundColor: color.secondary,
        borderTopRightRadius: 20,
        borderTopLeftRadius: 20,
      }}>
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? {selected: true} : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            style={{flex: 1}}>
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
              <Icon
                name={
                  label === 'Explore'
                    ? 'search-plus'
                    : label === 'Favourite'
                    ? 'heart'
                    : label === 'Map'
                    ? 'map-marker'
                    : 'list'
                }
                size={24}
                color={isFocused ? color.primary : color.dull_white}
              />
              <Text
                style={{color: isFocused ? color.primary : color.dull_white}}>
                {label}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
