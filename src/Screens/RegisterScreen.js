import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, Image, ScrollView, Alert} from 'react-native';
import {Input} from 'react-native-elements';
import VALUES from '../constants/values';
import {color} from '../constants/color';
import {SafeAreaView} from 'react-native-safe-area-context';

import Icon from 'react-native-vector-icons/FontAwesome';
import {Button} from 'react-native-elements';
import {useForm, Controller} from 'react-hook-form';
import {useSelector, useDispatch} from 'react-redux';
import {ActionTypes} from '../constants/actionTypes';
import {createStructuredSelector} from 'reselect';
import {
  isAddressFound,
  isAddressLoading,
  addresses,
  isAddressError,
  getAddressErrorMessage,
} from '../selectors/Address';
import {
  isRegisterError,
  getRegisterErrorMessage,
  getRegisterDetails,
  isUserRegister,
  isLoading,
  userDetails,
  errorUserDetails,
  isUserDetailsUpdated,
  updateUser,
  errorUpdateUser,
} from '../selectors/Register';
import {getToken, getTokenType} from '../selectors/Login';
import {
  captureScreenLoader,
  captureUserSignUp,
  isEmptyObj,
  validateEmail,
  validateStr,
} from '../utils';
import Loader from '../components/Loader';
import {useIsFocused} from '@react-navigation/native';

const stateSelector = createStructuredSelector({
  isAddressFound: isAddressFound,
  isAddressLoading: isAddressLoading,
  addresses: addresses,
  isAddressError: isAddressError,
  getAddressErrorMessage: getAddressErrorMessage,
  isRegisterError: isRegisterError,
  getRegisterErrorMessage: getRegisterErrorMessage,
  isUserRegister: isUserRegister,
  getRegisterDetails: getRegisterDetails,
  isLoading: isLoading,
  getToken: getToken,
  getTokenType: getTokenType,
  userDetails: userDetails,
  errorUserDetails: errorUserDetails,
  isUserDetailsUpdated: isUserDetailsUpdated,
  updateUser: updateUser,
  errorUpdateUser: errorUpdateUser,
});

export const RegisterScreen = props => {
  const [seePass, setSeePass] = useState(false);
  const [seeConPass, setSeeConPass] = useState(false);
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [confirmPass, setConfrimPass] = useState('');
  const [address, setAddress] = useState('');
  const [name, setName] = useState('');
  const [pincode, setPincode] = useState('');
  const [error, setError] = useState({name: null, status: false});
  const [choosenAddress, setChoosenAddress] = useState({});
  const isFocused = useIsFocused();

  const dispatch = useDispatch();

  const {
    getAddressErrorMessage,
    addresses,
    isAddressError,
    isAddressLoading,
    isAddressFound,
    isRegisterError,
    getRegisterErrorMessage,
    getRegisterDetails,
    isUserRegister,
    isLoading,
    getToken,
    getTokenType,
    userDetails,
    errorUserDetails,
    isUserDetailsUpdated,
    errorUpdateUser,
    updateUser,
  } = useSelector(stateSelector);

  useEffect(() => {
    dispatch({type: ActionTypes.INITIATE_RESET_REGISTER});

    setEmail('');
    setName('');
    setCity('');
    setState('');
    setCountry('');
    setConfrimPass('');
  }, [isFocused]);

  useEffect(() => {
    if (props.update) {
      captureScreenLoader('User Update Screen', 'User Update Screen');
      dispatch({
        type: ActionTypes.INITIATE_GET_USER_DETAILS,
        payload: {
          accessToken: getToken,
          tokenType: getTokenType,
        },
      });
    } else {
      captureScreenLoader('Register Screen', 'Register Screen');
      captureUserSignUp('Manual SignUp');
    }
  }, [props.update]);

  useEffect(() => {
    if (addresses.length > 0) {
      setChoosenAddress(addresses[0]);
    }
  }, [addresses]);

  useEffect(() => {
    if (!isEmptyObj(choosenAddress)) {
      setState(choosenAddress.state_name);
      setCountry(choosenAddress.country);
      setCity(choosenAddress.district_name);
    }
  }, [choosenAddress]);

  useEffect(() => {
    if (isUserRegister) {
      Alert.alert('Alert', 'User Registered Successfully !!', [
        // {
        //   text: 'Cancel',
        //   onPress: () => console.log('Cancel Pressed'),
        //   style: 'cancel',
        // },
        {
          text: 'OK',
          onPress: () => setTimeout(() => handleAlertOK(), 1000),
        },
      ]);
    }
  }, [isUserRegister]);

  useEffect(() => {
    if (isRegisterError) {
      if (!isEmptyObj(getRegisterErrorMessage)) {
        Alert.alert(
          'Alert',
          getRegisterErrorMessage.errors &&
            getRegisterErrorMessage.errors[
              Object.keys(getRegisterErrorMessage.errors)[0]
            ][0],
          [
            // {
            //   text: 'Cancel',
            //   onPress: () => console.log('Cancel Pressed'),
            //   style: 'cancel',
            // },
            {text: 'OK', onPress: () => console.log('ok pressed')},
          ],
        );
      }
    }
  }, [isRegisterError]);

  useEffect(() => {
    if (!isEmptyObj(userDetails)) {
      setName(userDetails.name);
      setEmail(userDetails.email);
      setAddress(userDetails.address);
      setPincode(userDetails.pincode);
      dispatch({
        type: ActionTypes.INITIATE_SEARCH_BY_PINCODE,
        pincode: userDetails.pincode,
      });
    }
  }, [userDetails]);

  useEffect(() => {
    console.log(
      'updateUser',
      'isUserUpdated',
      updateUser,
      isUserDetailsUpdated,
    );
    if (!isEmptyObj(updateUser) && isUserDetailsUpdated) {
      Alert.alert('Alert', 'User Details Updated Successfully.', [
        {
          text: 'OK',
          onPress: () => {
            dispatch({type: ActionTypes.INITIATE_RESET_REGISTER});
            props.navigation.pop();
          },
        },
      ]);
    }
  }, [updateUser, isUserDetailsUpdated]);

  useEffect(() => {
    if (!isEmptyObj(errorUpdateUser)) {
      console.log(errorUpdateUser);
    }
  }, [errorUpdateUser]);

  const handleSeePass = () => {
    setSeePass(!seePass);
  };

  const handleConSeePass = () => {
    setSeeConPass(!seeConPass);
  };

  const handleSubmit = () => {
    if (!validateStr(name)) {
      setError({name: 'name', status: true});
      return;
    }
    if (!validateStr(email) || !validateEmail(email)) {
      setError({name: 'email', status: true});
      return;
    }

    if (!props.update && (!validateStr(pass) || pass.length < 6)) {
      setError({name: 'password', status: true});
      return;
    }
    if (!props.update && !validateStr(confirmPass)) {
      setError({name: 'confirmPass', status: true});
      return;
    }
    if (!props.update && pass !== confirmPass) {
      setError({name: 'confirmPass', status: true});
      return;
    }
    if (!validateStr(address)) {
      setError({name: 'address', status: true});
      return;
    }
    if (!validateStr(pincode)) {
      setError({name: 'pincode', status: false});
    }
    if (!validateStr(city)) {
      setError({name: 'city', status: true});
      return;
    }
    if (!validateStr(state)) {
      setError({name: 'state', status: true});
      return;
    }
    if (!validateStr(country)) {
      setError({name: 'country', status: true});
      return;
    }

    setError({name: null, status: false});

    const payload = !props.update
      ? {
          name: name,
          email: email,
          address: address,
          city: city,
          pincode,
          state: choosenAddress.state_code,
          country: choosenAddress.country_code,
          password: pass,
        }
      : {
          name: name,
          email: email,
          address: address,
          city: city,
          pincode,
          state: choosenAddress.state_code,
          country: choosenAddress.country_code,
        };
    console.log('==>', payload);

    !props.update
      ? dispatch({type: ActionTypes.INITIATE_USER_REGISTER, payload: payload})
      : dispatch({
          type: ActionTypes.INITIATE_UPDATE_USER,
          payload: {
            data: payload,
            accessToken: getToken,
            tokenType: getTokenType,
          },
        });

    // console.log(data);
  };

  const handleAlertOK = () => {
    dispatch({type: ActionTypes.INITIATE_RESET_REGISTER});
    props.navigation.pop();
  };

  const handleInput = (typ, value) => {
    if (typ === 'name') {
      // if (!validateStr(value)) {
      //   setError({name: 'name', status: true});
      //   return;
      // }
      setName(value);
    } else if (typ === 'email') {
      setEmail(value);
    } else if (typ === 'password') {
      setPass(value);
    } else if (typ === 'confirmPass') {
      setConfrimPass(value);
    } else if (typ === 'state') {
      setState(value);
    } else if (typ === 'address') {
      setAddress(value);
    } else if (typ === 'city') {
      setCity(value);
    } else if (typ === 'country') {
      setCountry(value);
    } else if (typ === 'pincode') {
      setPincode(value);
      if (value.length !== 6) {
        setError({name: 'pincode', status: true});
        return;
      }
      setError({name: null, status: false});
      setPincode(value);
      dispatch({
        type: ActionTypes.INITIATE_SEARCH_BY_PINCODE,
        pincode: value,
      });
    }
  };

  // const handlePincode = txt => {
  //   if (txt.nativeEvent.text.length !== 6) {
  //     setPincodeErr('Enter Proper Pincode.');
  //     return;
  //   }
  //   setPincodeErr(null);
  //   setPincode(txt.nativeEvent.text);
  //   dispatch({
  //     type: ActionTypes.INITIATE_SEARCH_BY_PINCODE,
  //     pincode: txt.nativeEvent.text,
  //   });
  // };

  return (
    <SafeAreaView style={[styles.container]}>
      <ScrollView>
        {(isAddressLoading || isLoading) && (
          <Loader isLoading={isAddressLoading || isLoading} />
        )}
        <View style={styles.logoContainer}>
          <Image
            style={styles.LogoImage}
            source={require('../../assets/images/any.png')}
          />
        </View>
        <View style={styles.formContainer}>
          <View style={styles.borderContainer}>
            <Input
              placeholder="Enter Name"
              // containerStyle={{height: '20%'}}
              leftIconContainerStyle={styles.leftIconCoSty}
              renderErrorMessage={true}
              defaultValue={''}
              onChangeText={txt => handleInput('name', txt)}
              value={name}
              errorMessage={
                error.status &&
                error.name === 'name' &&
                'Please Enter Your Proper Full Name.'
              }
              leftIcon={<Icon name="user" size={24} color={color.secondary} />}
            />

            <Input
              placeholder="Enter Email address"
              // containerStyle={{height: '20%'}}
              // inputContainerStyle={{height: '25%'}}
              onChangeText={txt => handleInput('email', txt)}
              value={email}
              errorMessage={
                error.status &&
                error.name === 'email' &&
                'Please Enter Your Proper Email Address.'
              }
              leftIconContainerStyle={styles.leftIconCoSty}
              renderErrorMessage={true}
              leftIcon={
                <Icon name="envelope" size={20} color={color.secondary} />
              }
            />
            {!props.update && (
              <>
                <Input
                  placeholder="Password"
                  // containerStyle={{height: '20%'}}
                  // // inputContainerStyle={{height: '25%'}}

                  onChangeText={txt => handleInput('password', txt)}
                  value={pass}
                  errorMessage={
                    error.status &&
                    error.name === 'password' &&
                    'Please Enter Your Proper Atleast Six Character Password.'
                  }
                  leftIconContainerStyle={styles.leftIconCoSty}
                  leftIcon={
                    <Icon name="lock" size={24} color={color.secondary} />
                  }
                  rightIcon={
                    <Icon
                      name={seePass ? 'eye' : 'eye-slash'}
                      size={20}
                      color={color.secondary}
                      onPress={handleSeePass}
                    />
                  }
                  secureTextEntry={!seePass ? true : false}
                />
                <Input
                  placeholder="confirm password"
                  leftIconContainerStyle={styles.leftIconCoSty}
                  // containerStyle={{height: '25%'}}
                  // inputContainerStyle={{height: '25%'}}

                  onChangeText={txt => handleInput('confirmPass', txt)}
                  value={confirmPass}
                  errorMessage={
                    error.status &&
                    error.name === 'confirmPass' &&
                    'Please Enter Your Confirm Password.'
                  }
                  leftIcon={
                    <Icon name="lock" size={24} color={color.secondary} />
                  }
                  rightIcon={
                    <Icon
                      name={seeConPass ? 'eye' : 'eye-slash'}
                      size={20}
                      color={color.secondary}
                      onPress={handleConSeePass}
                    />
                  }
                  secureTextEntry={!seeConPass ? true : false}
                />
              </>
            )}

            <Input
              placeholder="Enter Address"
              // containerStyle={{height: '20%'}}
              // inputContainerStyle={{height: '25%'}}
              onChangeText={txt => handleInput('address', txt)}
              value={address}
              errorMessage={
                error.status &&
                error.name === 'address' &&
                'Please Enter Your Proper Address.'
              }
              renderErrorMessage={true}
              leftIconContainerStyle={styles.leftIconCoSty}
              leftIcon={
                <Icon name="map-marker" size={20} color={color.secondary} />
              }
            />

            <Input
              placeholder="Enter Pincode"
              // containerStyle={{height: '20%'}}
              // inputContainerStyle={{height: '25%'}}
              onChangeText={txt => handleInput('pincode', txt)}
              value={pincode}
              errorMessage={
                error.status &&
                error.name === 'pincode' &&
                'Please Enter Your Proper Pincode.'
              }
              keyboardType={'numeric'}
              maxLength={6}
              renderErrorMessage={true}
              leftIconContainerStyle={styles.leftIconCoSty}
              leftIcon={
                <Icon name="thumb-tack" size={20} color={color.secondary} />
              }
            />

            <Input
              placeholder="Enter City"
              onChangeText={txt => handleInput('city', txt)}
              value={city}
              errorMessage={
                error.status &&
                error.name === 'city' &&
                'Please Enter Your Proper City Name.'
              }
              disabled={isAddressFound}
              leftIconContainerStyle={styles.leftIconCoSty}
              leftIcon={
                <Icon name="map-marker" size={20} color={color.secondary} />
              }
            />
            <Input
              placeholder="Enter State"
              // containerStyle={{height: '20%'}}
              // inputContainerStyle={{height: '25%'}}

              onChangeText={txt => handleInput('state', txt)}
              value={state}
              disabled={isAddressFound}
              errorMessage={
                error.status &&
                error.name === 'state' &&
                'Please Enter Your Proper State Name.'
              }
              leftIconContainerStyle={styles.leftIconCoSty}
              leftIcon={
                <Icon name="map-marker" size={20} color={color.secondary} />
              }
            />
            <Input
              placeholder="Enter Country"
              // containerStyle={{height: '20%'}}
              // inputContainerStyle={{height: '25%'}}

              onChangeText={txt => handleInput('country', txt)}
              value={country}
              disabled={isAddressFound}
              errorMessage={
                error.status &&
                error.name === 'country' &&
                'Please Enter Your Proper Country Name.'
              }
              leftIconContainerStyle={styles.leftIconCoSty}
              leftIcon={<Icon name="globe" size={20} color={color.secondary} />}
            />
          </View>
        </View>
        <View style={{flex: 1}}>
          <View style={styles.btnPrimary}>
            <Button
              onPress={handleSubmit}
              title={!props.update ? 'Register' : 'Update'}
              buttonStyle={[styles.signuptext, styles.btnPrimary]}
              // containerStyle={styles.btnPrimary}
            />
          </View>
        </View>
        <View style={{flex: 1}}>
          <View style={styles.backBtn}>
            <Button
              title={'Back'}
              onPress={() => props.navigation.pop()}
              buttonStyle={[styles.backtext, styles.backBtns]}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  LogoImage: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
    marginVertical: VALUES.miniVerticalMargin,
  },
  btnPrimary: {
    backgroundColor: color.primary,
    borderRadius: 30,
    // justifyContent: 'center',
    // alignItems: 'center',
    // alignSelf: 'center',
    marginHorizontal: VALUES.lowHorizontalMargin,
    //  marginVertical: VALUES.lowVerticalMargin,
  },
  backBtn: {
    marginTop: VALUES.miniHorizontalMargin,
    // marginVertical: VALUES.miniVerticalMargin,
    backgroundColor: color.grey,
    borderRadius: 30,
    marginHorizontal: VALUES.lowHorizontalMargin,
    // marginBottom: VALUES.lowHorizontalMargin,
  },
  backBtns: {
    // marginTop: VALUES.miniHorizontalMargin,
    // marginVertical: VALUES.miniVerticalMargin,
    backgroundColor: color.grey,
    borderRadius: 30,
    marginHorizontal: VALUES.lowHorizontalMargin,
  },
  borderContainer: {
    marginHorizontal: VALUES.miniHorizontalMargin,
  },
  backtext: {
    // alignSelf: 'center',
    fontFamily: VALUES.boldFont,
    fontSize: VALUES.smallFontSize,
    color: color.secondary,
    backgroundColor: color.secondary,
  },
  confirminput: {
    marginVertical: VALUES.lowVerticalMargin + 20,
  },
  signuptext: {
    alignSelf: 'center',
    fontFamily: VALUES.boldFont,
    fontSize: VALUES.smallFontSize,
    color: color.dull_white,
  },
  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: VALUES.miniVerticalMargin,
  },
  formContainer: {
    flex: 1,

    marginHorizontal: VALUES.miniHorizontalMargin,
  },
  leftIconCoSty: {
    margin: 5,
    paddingBottom: 5,
  },
});
