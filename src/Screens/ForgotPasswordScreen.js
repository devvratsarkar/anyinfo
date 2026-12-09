import React, {useEffect, useState} from 'react';
import {View, Text, Dimensions, StyleSheet} from 'react-native';
import {Button, Overlay, Input} from 'react-native-elements';
import {color} from '../constants/color';
import {
  captureScreenLoader,
  isEmptyObj,
  validateEmail,
  validateStr,
} from '../utils';
import Icon from 'react-native-vector-icons/FontAwesome';
import VALUES from '../constants/values';
import {ScrollView} from 'react-native';
import {KeyboardAvoidingView} from 'react-native';
import {Platform} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {createStructuredSelector} from 'reselect';
import {
  errorForgotPassword,
  forgotPassword,
  resetPassword,
  errorResetPassword,
} from '../selectors/Login';
import {ActionTypes} from '../constants/actionTypes';
import {Alert} from 'react-native';

const stateSelector = createStructuredSelector({
  forgotPassword: forgotPassword,
  errorForgotPassword: errorForgotPassword,
  resetPassword: resetPassword,
  errorResetPassword: errorResetPassword,
});
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export const ForgotPasswordScreen = props => {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [pass, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [token, setToken] = useState('');
  const [passError, setPasswordError] = useState(false);
  const [conPassError, setConPassError] = useState(false);
  const [tokenError, setTokenError] = useState(false);

  const dispatch = useDispatch();

  const {
    forgotPassword,
    errorForgotPassword,
    resetPassword,
    errorResetPassword,
  } = useSelector(stateSelector);

  //   useEffect(() => {
  //     // dispatch({type: ActionTypes.RESET_LOGIN});
  //   }, []);

  useEffect(() => {
    setVisible(props.isVisible);
  }, [props.isVisible]);

  const toggleOverlay = () => {
    setVisible(!visible);
    props.toggleAlert();
  };

  useEffect(() => {
    console.log(forgotPassword);
    if (!isEmptyObj(forgotPassword)) {
      //   Alert.alert('Alert', forgotPassword.msg);
      setShowResetPassword(true);
      captureScreenLoader('Reset Password Screen', 'Reset Password Screen');
    } else {
      captureScreenLoader('Forgot Password Screen', 'Forgot Password Screen');
    }
  }, [forgotPassword]);
  //   useEffect(() => {
  //     console.log('ZXCXC', errorForgotPassword);
  //     if (!isEmptyObj(errorForgotPassword)) {
  //       Alert.alert('Alert', errorForgotPassword.msg);
  //       setShowResetPassword(false);
  //     }
  //   }, [errorForgotPassword]);

  useEffect(() => {
    console.log(resetPassword);
    if (!isEmptyObj(resetPassword)) {
      setShowResetPassword(false);
      Alert.alert('Alert', 'Password Reset Succesfully!', [
        {
          text: 'OK',
          onPress: () => {
            toggleOverlay();
            dispatch({type: ActionTypes.INITIATE_RESET_LOGIN});
          },
        },
      ]);
    }
  }, [resetPassword]);
  //   useEffect(() => {
  //     console.log(errorResetPassword);
  //     if (!isEmptyObj(errorResetPassword)) {
  //       setShowResetPassword(false);
  //       Alert.alert('Alert', errorResetPassword.msg, {
  //         text: 'OK',
  //         onPress: () => {
  //           toggleOverlay();
  //           dispatch({type: ActionTypes.INITIATE_RESET_LOGIN});
  //         },
  //       });
  //     }
  //   }, [errorResetPassword]);

  const onChange = email => {
    if (!validateEmail(email)) {
      setEmailError('Enter Proper Email Address.');
      //   setDisabled(false);
    } else {
      setEmailError('');
    }
    setEmail(email);
  };
  const handleSubmit = () => {
    if (!validateEmail(email)) {
      setEmailError('Enter Proper Email Address.');
      return;
    }
    setEmailError('');
    dispatch({
      type: ActionTypes.INITIATE_FORGOT_PASSWORD,
      payload: {data: {email: email}},
    });
  };

  const handleChange = (typ, value) => {
    if (typ === 'email') {
      if (!validateEmail(value)) {
        setEmailError(true);
      } else {
        setEmailError(false);
      }
      setEmail(value);
    } else if (typ === 'password') {
      if (!validateStr(value)) {
        setPasswordError(true);
      } else {
        setPasswordError(false);
      }
      setPassword(value);
    } else if (typ === 'confirmPassword') {
      if (!validateStr(value) && pass !== confirmPassword) {
        setConPassError(true);
      } else {
        setConPassError(false);
      }
      setConfirmPassword(value);
    } else if (typ === 'token') {
      if (!validateStr(value) && value.length !== 6) {
        setTokenError(true);
      } else {
        setTokenError(false);
      }
      setToken(value);
    }
  };

  const handleResetSubmit = () => {
    if (!validateEmail(email)) {
      setEmailError(true);
      return;
    }
    if (!validateStr(pass)) {
      setPasswordError(true);
      return;
    }
    if (!validateStr(confirmPassword)) {
      setConPassError(true);
      return;
    }
    if (pass !== confirmPassword) {
      setConPassError(true);
      return;
    }
    if (!validateStr(token)) {
      setTokenError(true);
      return;
    }
    setEmailError(false);
    setPasswordError(false);
    setConPassError(false);
    setTokenError(false);

    let payload = {
      email: email,
      password: pass,
      password_confirmation: confirmPassword,
      token: token,
    };
    console.log(payload);
    dispatch({
      type: ActionTypes.INITIATE_RESET_PASSWORD,
      payload: {data: payload},
    });
  };

  return (
    <Overlay
      fullScreen={false}
      isVisible={visible}
      overlayStyle={{
        backgroundColor: color.dull_white,
        height: showResetPassword ? hp('80%') : hp('30%'),
        width: wp('80%'),
        borderRadius: 30,
        borderColor: color.secondary,
        borderWidth: 2,
        margin: 20,
      }}
      onBackdropPress={toggleOverlay}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
        style={styles.container}
        enabled={false}>
        <View style={{flex: 1}}>
          {showResetPassword ? (
            <ResetPasswordFlow
              handleChange={handleChange}
              handleResetSubmit={handleResetSubmit}
              emailError={emailError}
              errorPassword={passError}
              errorConfirmPassword={conPassError}
              errorToken={tokenError}
              email={email}
            />
          ) : (
            <EmailFlow
              onChange={onChange}
              handleSubmit={handleSubmit}
              emailError={emailError}
            />
          )}
        </View>
      </KeyboardAvoidingView>
    </Overlay>
  );
};

const EmailFlow = props => {
  return (
    <View style={styles.forgotPasswordContainer}>
      {/* <View style={{flex: 1}}>
        <Text style={styles.forgotTxt}>Forgot Password </Text>
      </View> */}
      <View
        style={{
          flex: 1,
          marginBottom: 20,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Input
          inputContainerStyle={styles.emailInputConSty}
          containerStyle={styles.emailConSty}
          placeholder="Email address"
          defaultValue={''}
          onChangeText={props.onChange}
          leftIconContainerStyle={styles.leftIconCoSty}
          renderErrorMessage={true}
          errorMessage={
            props.emailError && 'Please Enter Your Proper Email Address.'
          }
          leftIcon={<Icon name="envelope" size={20} color={color.secondary} />}
        />
      </View>
      <View style={styles.btnPrimary}>
        <Button
          onPress={props.handleSubmit}
          title={'Submit'}
          buttonStyle={{backgroundColor: color.primary, borderRadius: 20}}
        />
      </View>
    </View>
  );
};

const ResetPasswordFlow = props => {
  const [see, setSee] = useState(false);
  const [seeCon, setSeeCon] = useState(false);
  const handleConSeePass = () => {
    setSeeCon(!seeCon);
  };
  const handleSeePass = () => {
    setSee(!see);
  };

  useEffect(() => {}, []);
  return (
    <ScrollView>
      <View style={{flex: 1}}>
        <View style={{flex: 1}}>
          <Text style={styles.forgotTxt}>Reset Your Password </Text>
        </View>
        <View style={{flex: 1}}>
          <Input
            inputContainerStyle={styles.emailInputConSty}
            containerStyle={styles.emailConSty}
            placeholder="Email address"
            defaultValue={props.email}
            onChangeText={txt => props.handleChange('email', txt)}
            leftIconContainerStyle={styles.leftIconCoSty}
            renderErrorMessage={true}
            errorMessage={
              props.emailError && 'Please Enter Your Proper Email Address.'
            }
            leftIcon={
              <Icon name="envelope" size={20} color={color.secondary} />
            }
          />
        </View>
        <View style={{flex: 1}}>
          <Input
            inputContainerStyle={styles.passInputConSty}
            containerStyle={styles.passConSty}
            placeholder="Password"
            leftIconContainerStyle={styles.leftIconCoSty}
            onChangeText={txt => props.handleChange('password', txt)}
            renderErrorMessage={true}
            errorMessage={
              props.errorPassword && 'Please Enter Proper Password.'
            }
            leftIcon={<Icon name="lock" size={24} color={color.secondary} />}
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
        </View>
        <View style={{flex: 1}}>
          <Input
            inputContainerStyle={styles.passInputConSty}
            containerStyle={styles.passConSty}
            placeholder="Confirm Password"
            leftIconContainerStyle={styles.leftIconCoSty}
            onChangeText={txt => props.handleChange('confirmPassword', txt)}
            renderErrorMessage={true}
            errorMessage={
              props.errorConfirmPassword && 'Please Enter Proper Password.'
            }
            leftIcon={<Icon name="lock" size={24} color={color.secondary} />}
            rightIcon={
              <Icon
                name={seeCon ? 'eye' : 'eye-slash'}
                size={20}
                color={color.secondary}
                onPress={handleConSeePass}
              />
            }
            secureTextEntry={!seeCon ? true : false}
          />
        </View>
        <View style={{flex: 1}}>
          <Input
            inputContainerStyle={styles.emailInputConSty}
            containerStyle={styles.emailConSty}
            placeholder="Secret Token"
            defaultValue={''}
            keyboardType={'numeric'}
            onChangeText={txt => props.handleChange('token', txt)}
            leftIconContainerStyle={styles.leftIconCoSty}
            renderErrorMessage={true}
            errorMessage={props.errorToken && 'Please Enter Your Secret Token.'}
            leftIcon={
              <Icon name="user-secret" size={20} color={color.secondary} />
            }
          />
        </View>
        <View style={{flex: 1}}>
          <Text style={styles.forgotTxt1}>
            We Had Mailed You, Secret Token.
          </Text>
        </View>
        <View style={styles.btnPrimary}>
          <Button
            onPress={props.handleResetSubmit}
            title={'Submit'}
            buttonStyle={{backgroundColor: color.primary, borderRadius: 20}}
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  btnPrimary: {
    // flex: 1,
    paddingHorizontal: VALUES.lowHorizontalPadding,
    backgroundColor: color.primary,
    marginHorizontal: VALUES.lowHorizontalMargin,
    borderRadius: 30,
    marginVertical: VALUES.lowVerticalMargin,
  },
  emailInputConSty: {marginTop: 15, marginHorizontal: 5},
  emailConSty: {flex: 1},
  leftIconCoSty: {
    margin: 5,
    paddingBottom: 5,
  },
  forgotPasswordContainer: {
    flex: 1,
    // height: hp('30%'),
    // width: wp('80%'),
  },
  container: {
    flex: 1,
  },
  passInputConSty: {
    marginLeft: 5,
  },
  passConSty: {flex: 1},
  forgotTxt: {
    color: color.secondary,
    fontSize: VALUES.defaultFontSize,
    alignSelf: 'center',
    // backgroundColor: 'red',
    fontFamily: VALUES.boldFont,
    marginVertical: VALUES.lowVerticalMargin,
    textDecorationLine: 'underline',
  },
  forgotTxt1: {
    color: color.secondary,
    fontSize: VALUES.smallFontSize,
    alignSelf: 'center',
    fontFamily: VALUES.regularFont,
    marginVertical: VALUES.lowVerticalMargin,
    // textDecorationLine: 'underline',
  },
});
