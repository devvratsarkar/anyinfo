/* eslint-disable prettier/prettier */
/* eslint-disable react/self-closing-comp */
/* eslint-disable prettier/prettier */
import React, {useState, useEffect} from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {SplashScreen} from '../Screens/SPLASHSCREEN';
import {LoginScreen} from '../Screens/LoginScreen';
import {RegisterScreen} from '../Screens/RegisterScreen';
import {FavouriteScreen} from '../Screens/FavouriteScreen';
import {ExploreScreen, NearBySearchScreen} from '../Screens/ExploreScreen';
import {MoreScreen} from '../Screens/MoreScreen';

import {MapFlow, MapScreen} from '../Screens/MapScreen';
import {NotFoundScreen} from '../Screens/NotFoundScreen';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {CustomTabs} from '../components/CustomTabs';
import {AccountInfoScreen} from '../Screens/More/AccountInfoScreen';
import {PrivacyScreen} from '../Screens/More/PrivacyScreen';
import {TermsAndConditionScreen} from '../Screens/More/TermsAndConditionScreen';
import {useSelector, useDispatch} from 'react-redux';

import {isUserLoginIn, getUserDetails, guestFlow} from '../selectors/Login';
import {createStructuredSelector} from 'reselect';
import {DetailScreen} from '../Screens/DetailScreen';
import {toTitleCase} from '../utils';

const stateSelector = createStructuredSelector({
  isUserLoginIn: isUserLoginIn,
  getUserDetails: getUserDetails,
  guestFlow: guestFlow,
});

const AnyInformationStack = createStackNavigator();

const MoreScreenStack = createStackNavigator();

const Bottomtab = createBottomTabNavigator();

const ExploreStack = createStackNavigator();

const MyTabs = () => {
  return (
    <Bottomtab.Navigator tabBar={props => <CustomTabs {...props} />}>
      <Bottomtab.Screen name="Explore" component={ExploreRoute} />
      <Bottomtab.Screen name="Favourite" component={FavouriteScreen} />
      <Bottomtab.Screen name="Map" component={MapScreen} />
      <Bottomtab.Screen name="More" component={MoreScreenRoute} />
    </Bottomtab.Navigator>
  );
};

export const AnyInformationRoutes = () => {
  const {isUserLoginIn, guestFlow} = useSelector(stateSelector);
  // console.log('isLo', isUserLoginIn, guestFlow);
  return (
    <AnyInformationStack.Navigator initialRouteName="Splash">
      {isUserLoginIn || guestFlow ? (
        <>
          <AnyInformationStack.Screen
            name="Dashboard"
            options={{headerShown: false}}
            component={MyTabs}
          />
          <AnyInformationStack.Screen
            options={{headerShown: true}}
            name="Detail"
            component={DetailScreen}
          />

          <AnyInformationStack.Screen
            name="Account Detail"
            options={{headerShown: true}}
            component={AccountInfoScreen}
          />
          <AnyInformationStack.Screen
            name="Privacy"
            options={{headerShown: true}}
            component={PrivacyScreen}
          />
          <AnyInformationStack.Screen
            name="Terms And Condition"
            options={{headerShown: true}}
            component={TermsAndConditionScreen}
          />
        </>
      ) : (
        <>
          <AnyInformationStack.Screen
            name="Splash"
            options={{headerShown: false}}
            component={SplashScreen}
          />
          <AnyInformationStack.Screen
            name="Login"
            options={{headerShown: false}}
            component={LoginScreen}
          />
          <AnyInformationStack.Screen
            name="Register"
            component={RegisterScreen}
          />
          <AnyInformationStack.Screen
            name="NotFound"
            component={NotFoundScreen}
          />
        </>
      )}
    </AnyInformationStack.Navigator>
  );
};

const MoreScreenRoute = () => {
  return (
    <MoreScreenStack.Navigator initialRouteName="More" headerMode="none">
      <MoreScreenStack.Screen name="More" component={MoreScreen} />
    </MoreScreenStack.Navigator>
  );
};

const ExploreRoute = () => {
  return (
    <ExploreStack.Navigator initialRouteName="Explore">
      <ExploreStack.Screen
        options={{headerShown: false}}
        name="Explore"
        component={ExploreScreen}
      />
    </ExploreStack.Navigator>
  );
};
