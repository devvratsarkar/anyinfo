import React, {useEffect} from 'react';
import {Text, ScrollView, StyleSheet} from 'react-native';
import {captureScreenLoader} from '../../utils';

const TERMS_AND_CONDITIONS_TEXT = (
  <>
    <Text style={{fontWeight: 'bold'}}>Terms and Conditions</Text>
    {'\n\n'}
    Last updated: January 31, 2026
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>1. Acceptance of Terms</Text>
    {'\n'}
    By accessing and using Any Information, you agree to be bound by these Terms and Conditions.
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>2. Use of Service</Text>
    {'\n'}
    You agree to use this application only for lawful purposes and in accordance with these Terms.
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>3. User Accounts</Text>
    {'\n'}
    - You are responsible for maintaining the confidentiality of your account
    {'\n'}
    - You must provide accurate and complete information
    {'\n'}
    - You are responsible for all activities under your account
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>4. Intellectual Property</Text>
    {'\n'}
    All content, features, and functionality are owned by Any Information and are protected by copyright and other intellectual property laws.
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>5. Prohibited Activities</Text>
    {'\n'}
    You may not:
    {'\n'}
    - Use the service for any illegal purpose
    {'\n'}
    - Attempt to gain unauthorized access
    {'\n'}
    - Interfere with the proper working of the service
    {'\n'}
    - Upload malicious code or content
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>6. Limitation of Liability</Text>
    {'\n'}
    Any Information shall not be liable for any indirect, incidental, special, or consequential damages.
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>7. Changes to Terms</Text>
    {'\n'}
    We reserve the right to modify these terms at any time. Continued use constitutes acceptance of modified terms.
    {'\n\n'}
    <Text style={{fontWeight: 'bold'}}>8. Contact Information</Text>
    {'\n'}
    For questions about these Terms, please contact: anyinformation@gmail.com or gkm.logistics@gmail.com.
  </>
);

export const TermsAndConditionScreen = () => {
  useEffect(() => {
    captureScreenLoader(
      'TermsAndConditionScreen Loaded',
      'TermsAndConditionScreen Loaded',
    );
  }, []);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}>
      <Text style={styles.content}>{TERMS_AND_CONDITIONS_TEXT}</Text>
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
