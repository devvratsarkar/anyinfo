import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Image,
  Alert,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {ScrollView, TouchableOpacity} from 'react-native-gesture-handler';
import {Input, Divider} from 'react-native-elements';
import VALUES from '../constants/values';
import {color} from '../constants/color';
import Icon from 'react-native-vector-icons/FontAwesome';
import {Button} from 'react-native-elements/dist/buttons/Button';
import {useForm, Controller} from 'react-hook-form';
import {useSelector, useDispatch} from 'react-redux';
import {ActionTypes} from '../constants/actionTypes';
import {createStructuredSelector} from 'reselect';
import AwesomeAlert from 'react-native-awesome-alerts';

import {
  getErrorMessage,
  getUserDetails,
  isError,
  isLoading,
  isUserLoginIn,
  getToken,
  getTokenType,
  guestFlow,
} from '../selectors/Login';
import Loader from '../components/Loader';
import {
  captureScreenLoader,
  captureUserLogin,
  isEmptyObj,
  validateStr,
} from '../utils';
import {TouchableWithoutFeedback} from 'react-native';
import {ForgotPasswordScreen} from './ForgotPasswordScreen';

const stateSelector = createStructuredSelector({
  isUserLoginIn: isUserLoginIn,
  getErrorMessage: getErrorMessage,
  isLoading: isLoading,
  getUserDetails: getUserDetails,
  isError: isError,
  getToken: getToken,
  getTokenType: getTokenType,
  guestFlow: guestFlow,
});

export const LoginScreen = props => {
  const [see, setSee] = useState(false);
  const [alert, setAlert] = useState(false);

  const {
    getErrorMessage,
    getUserDetails,
    isError,
    isLoading,
    isUserLoginIn,
    getToken,
    getTokenType,
    guestFlow,
  } = useSelector(stateSelector);

  const dispatch = useDispatch();
  const {
    control,
    handleSubmit,
    formState: {errors},
    setValue,
    getValues,
  } = useForm();

  console.log(
    '--->DATA',
    getToken,
    getTokenType,
    getUserDetails,
    isUserLoginIn,
  );

  useEffect(() => {
    captureScreenLoader('LoginScreen', 'LoginScreen');
  }, []);

  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      dispatch({type: ActionTypes.INITIATE_RESET_LOGIN});
      dispatch({type: ActionTypes.INITIATE_GET_TOKEN});
      setValue('email', '');
      setValue('password', '');
    });
    return unsubscribe;
  }, [props.navigation]);

  useEffect(() => {
    // console.log(validateStr(getToken), '-->', getToken);
    if (validateStr(getToken) && validateStr(getTokenType)) {
      dispatch({
        type: ActionTypes.INITIATE_LOGIN_BY_TOKEN,
        payload: {token: getToken, tokenType: getTokenType},
      });
    }
  }, [getToken, getTokenType]);

  useEffect(() => {
    if (isError) {
      if (
        getErrorMessage !== '' &&
        getErrorMessage !== null &&
        getErrorMessage !== undefined
      ) {
        Alert.alert('Alert', getErrorMessage.msg, [
          // {
          //   text: 'Cancel',
          //   onPress: () => console.log('Cancel Pressed'),
          //   style: 'cancel',
          // },
          {
            text: 'OK',
            onPress: () => dispatch({type: ActionTypes.INITIATE_RESET_LOGIN}),
          },
        ]);
      }
    }
  }, [isError]);

  useEffect(() => {
    if (!isEmptyObj(getUserDetails)) {
      if (isUserLoginIn) {
        dispatch({
          type: ActionTypes.INITIATE_SAVE_TOKEN,
          payload: {
            token: getUserDetails.access_token,
            tokenType: getUserDetails.token_type,
          },
        });
      }
    }
  }, [getUserDetails]);

  const goToLogin = rout => {
    props.navigation.navigate(rout);
  };
  const handleSeePass = () => {
    setSee(!see);
  };
  const onSubmit = data => {
    captureUserLogin('manual login');
    dispatch({type: ActionTypes.INITIATE_LOGIN, payload: data});
  };
  const handleForgotPassword = () => {
    console.log('forgot password flow');
    setAlert(!alert);
  };
  const toggleAlert = () => {
    setAlert(!alert);
  };

  const handleSkip = () => {
    captureUserLogin('skip login');
    dispatch({type: ActionTypes.INITIATE_SKIP, payload: 'GUEST'});
  };

  return (
    <SafeAreaView style={[styles.container]}>
      {alert && (
        <ForgotPasswordScreen isVisible={alert} toggleAlert={toggleAlert} />
      )}
      <ScrollView>
        <View style={{flex: 1}}>
          {isLoading && <Loader isLoading={isLoading} />}
          <View style={styles.logoContainer}>
            <Image
              style={styles.LogoImage}
              source={require('../../assets/images/any.png')}
            />
          </View>
          <View style={styles.PleaseText}>
            <Text style={styles.LoginText}>Please login to continue</Text>
          </View>
        </View>

        <View style={{flex: 2}}>
          <View style={styles.borderContainer}>
            <Controller
              control={control}
              rules={{required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/}}
              name={'email'}
              render={({field: {onChange, onBlur, value}}) => {
                return (
                  <Input
                    inputContainerStyle={styles.emailInputConSty}
                    containerStyle={styles.emailConSty}
                    placeholder="Email address"
                    defaultValue={''}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    leftIconContainerStyle={styles.leftIconCoSty}
                    renderErrorMessage={true}
                    errorMessage={
                      errors.email && 'Please Enter Your Proper Email Address.'
                    }
                    leftIcon={
                      <Icon name="envelope" size={20} color={color.secondary} />
                    }
                  />
                );
              }}
            />

            <View style={{flex: 1, flexDirection: 'row'}}>
              <Controller
                control={control}
                rules={{required: true}}
                name={'password'}
                defaultValue={''}
                render={({field: {onChange, onBlur, value}}) => {
                  return (
                    <Input
                      inputContainerStyle={styles.passInputConSty}
                      containerStyle={styles.passConSty}
                      placeholder="Password"
                      leftIconContainerStyle={styles.leftIconCoSty}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      value={value}
                      renderErrorMessage={true}
                      errorMessage={
                        errors.password && 'Please Enter Proper Password.'
                      }
                      leftIcon={
                        <Icon name="lock" size={24} color={color.secondary} />
                      }
                      rightIcon={
                        <Icon
                          name={see ? 'eye' : 'eye-slash'}
                          size={20}
                          color={color.secondary}
                          onPress={handleSeePass}
                        />
                      }
                      secureTextEntry={!see ? true : false}
                    />
                  );
                }}
              />

              <TouchableWithoutFeedback onPress={handleForgotPassword}>
                <Text style={styles.forgettext}>forget</Text>
              </TouchableWithoutFeedback>
            </View>
          </View>
          <View style={styles.btnPrimary}>
            <Button
              onPress={handleSubmit(onSubmit)}
              title={'Login'}
              buttonStyle={{backgroundColor: color.primary, borderRadius: 20}}
            />
          </View>
          <View style={styles.btnSkip}>
            <Button
              onPress={handleSkip}
              title={'Skip'}
              buttonStyle={{
                backgroundColor: color.grey,
                borderRadius: 20,
              }}
            />
          </View>
        </View>

        <View style={styles.signUpContainer}>
          <Text style={styles.Accountflex}>DON'T HAVE ACCOUNT ?</Text>
          <TouchableOpacity onPress={() => goToLogin('Register')}>
            <Text style={styles.signuptext}>SIGN UP</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  logoContainer: {
    marginVertical: VALUES.lowVerticalMargin,
  },
  LogoImage: {
    width: 160,
    height: 160,
    marginHorizontal: VALUES.extraHorizontalMargin,
    marginVertical: VALUES.lowVerticalMargin - 10,
    alignSelf: 'center',
  },
  continuetext: {
    alignSelf: 'center',
    fontFamily: VALUES.boldFont,
    fontSize: VALUES.smallFontSize + 2,
    color: color.red,
  },
  signUpContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: 'red',
  },
  borderContainer: {
    flex: 1,

    marginVertical: VALUES.miniVerticalMargin,
    marginHorizontal: VALUES.miniHorizontalMargin,
  },
  leftIconCoSty: {
    margin: 5,
    paddingBottom: 5,
  },
  passInputConSty: {
    marginLeft: 5,
  },
  passConSty: {height: '50%', width: '85%'},

  emailInputConSty: {marginTop: 15, marginHorizontal: 5},
  emailConSty: {height: '50%'},
  btnPrimary: {
    flex: 1,
    paddingHorizontal: VALUES.lowHorizontalPadding,
    backgroundColor: color.primary,
    marginHorizontal: VALUES.lowHorizontalMargin,
    borderRadius: 30,
    marginVertical: VALUES.lowVerticalMargin,
  },
  btnSkip: {
    flex: 1,
    paddingHorizontal: VALUES.lowHorizontalPadding,
    backgroundColor: color.grey,
    marginHorizontal: VALUES.lowHorizontalMargin,
    borderRadius: 30,
    marginVertical: VALUES.lowVerticalMargin,
  },
  lastContainerflex: {
    flex: 2,
    alignSelf: 'center',
  },
  signuptext: {
    marginVertical: VALUES.miniVerticalMargin,
    fontFamily: VALUES.boldFont,
    fontSize: VALUES.smallFontSize,
    color: color.grey,
  },

  PleaseText: {
    flexDirection: 'row',
    alignSelf: 'center',
  },
  LoginText: {
    alignSelf: 'center',
    fontFamily: VALUES.regularFont,
    fontSize: VALUES.smallFontSize,
    marginTop: VALUES.lowVerticalMargin,
    marginBottom: 5,
    color: color.secondary,
  },
  btnLogin: {
    alignSelf: 'center',
    fontFamily: VALUES.regularFont,
    fontSize: VALUES.smallFontSize,
    color: color.dull_white,
  },
  Accountflex: {
    fontFamily: VALUES.regularFont,
    fontSize: VALUES.smallFontSize,
    color: color.secondary,
    marginVertical: VALUES.miniVerticalMargin,
  },
  forgettext: {
    marginTop: 20,
    color: color.secondary,
    // alignSelf: 'center',
    // marginHorizontal: VALUES.extraHorizontalMargin - 10,
  },
});
