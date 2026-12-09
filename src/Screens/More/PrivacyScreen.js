import React, {useEffect} from 'react';
import {Text, ScrollView, StyleSheet} from 'react-native';
import {captureScreenLoader} from '../../utils';

const PRIVACY_POLICY_TEXT = (
  <>
    <Text style={{fontWeight: 'bold'}}>
      Privacy Policy of Any Information app Nearby Search Application
    </Text>
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>Effective Date:</Text> 1st January, 2023
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>1. Introduction</Text>
    {'\n'}
    Welcome to Any Information. We are committed to protecting and
    respecting your privacy. This Privacy Policy explains how we collect,
    use, disclose, and safeguard your information when you use our Nearby
    Search Application. The "Application" , including emergency services,
    taxi services, and other location-based services is done via the Google
    Places API.
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>2. Information We Collect</Text>
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>a. Personal Information:</Text>
    {'\n'}
    - <Text style={{fontWeight: 'bold'}}>User Registration:</Text> When you
    register for our Application, we may collect personal information such
    as your name, email address, and phone number. Registration is optional,
    not compulsory . There is skip option below login and hence users have
    the option to use the Application without registering.
    {'\n'}
    - <Text style={{fontWeight: 'bold'}}>Location Data:</Text> We collect
    your current location to provide location-based services such as nearby
    emergency services and taxi services, restaurant, banks, ATMs, Mall,
    etc. This data is collected through your device's GPS and the Google
    Places through Google API only.
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>b. Usage Data:</Text>
    {'\n'}
    We collect information about your interactions with the Application,
    such as search queries, selected services, and interaction timestamps,
    etc from Google data through Google API.
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>3. How We Use Your Information</Text>
    {'\n'}
    We use the collected information for the following purposes:
    {'\n'}
    - <Text style={{fontWeight: 'bold'}}>Providing Services:</Text> To
    provide you with location-based services such as nearby emergency
    services and taxi services, restaurant, banks, ATMs, Mall, etc. through
    Google API. We do not collect any data directly from customers
    {'\n'}
    - <Text style={{fontWeight: 'bold'}}>Improving Services:</Text> To
    improve the functionality, performance, and user experience of our
    Application.
    {'\n'}
    - <Text style={{fontWeight: 'bold'}}>Communication:</Text> To
    communicate with you about updates, offers, and other relevant
    information, if you have registered with us. If not registered and
    using our app by skipping registration this will not be affecting you in
    any manner.
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>
      4. Information Sharing and Disclosure
    </Text>
    {'\n'}
    We do not share your personal information with third parties except as
    follows:
    {'\n'}
    - <Text style={{fontWeight: 'bold'}}>Google Places API:</Text> We share
    your location data with the Google Places API to provide you with
    location-based services.
    {'\n'}
    - <Text style={{fontWeight: 'bold'}}>Legal Requirements:</Text> We may
    disclose your information if required to do so by law or in response to
    valid requests by public authorities (e.g., a court or a government
    agency).
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>5. Data Retention and Purging</Text>
    {'\n'}
    - <Text style={{fontWeight: 'bold'}}>Retention:</Text> We retain your
    personal information only for as long as necessary to fulfill the
    purposes for which it was collected or as required by law. If you are
    using our app without registering by clicking skip procedure this will
    not affect you any manner.
    {'\n'}
    - <Text style={{fontWeight: 'bold'}}>Purging:</Text> If you choose to
    delete your account or if your account remains inactive for an extended
    period, we will purge your personal information from our systems. You
    may request deletion of your account and data at any time by contacting
    us at anyinformation.india@gmail.com. or through gkm.logistics@gmail.com.
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>6. Security</Text>
    {'\n'}
    We implement appropriate technical and organizational measures to
    protect your personal information against unauthorized access,
    alteration, disclosure, or destruction. However, no security system is
    impenetrable, and we cannot guarantee the absolute security of your
    data. If you are using registration skip procedure this will not
    applicable to you.
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>7. Your Rights</Text>
    {'\n'}
    - <Text style={{fontWeight: 'bold'}}>Access and Update:</Text> You have
    the right to access and update your personal information at any time by
    logging into your account or contacting us.
    {'\n'}
    - <Text style={{fontWeight: 'bold'}}>Deletion:</Text> You have the right
    to request the deletion of your personal information. We will comply
    with your request, subject to any legal obligations to retain certain
    information.
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>8. Children's Privacy</Text>
    {'\n'}
    Our Application is not intended for use by children under the age of 13.
    We do not knowingly collect personal information from children under 13.
    If we become aware that we have inadvertently collected personal
    information from a child under 13, we will take steps to delete such
    information.
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>
      9. Changes to This Privacy Policy
    </Text>
    {'\n'}
    We may update this Privacy Policy from time to time. We will notify you
    of any changes by posting the new Privacy Policy on this page. You are
    advised to review this Privacy Policy periodically for any changes.
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>10. Contact Us</Text>
    {'\n'}
    If you have any questions or concerns about this Privacy Policy, please
    contact us at anyinformation@gmail.com or gkm.logistics@gmail.com.
  </>
);

export const PrivacyScreen = () => {
  useEffect(() => {
    captureScreenLoader('PrivacyScreen Loaded', 'PrivacyScreen Loaded');
  }, []);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}>
      <Text style={styles.content}>{PRIVACY_POLICY_TEXT}</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  content: {
    width: '100%',
    fontSize: 14,
    lineHeight: 22,
    color: '#333',
    flexShrink: 1,
  },
});
