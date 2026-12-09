import React from 'react';
import {Alert, View, Text, StyleSheet, Image, Share, TouchableOpacity} from 'react-native';
import {color} from '../../constants/color';
import {CALL_DIRECTION_ICON} from '../../constants/images';
import VALUES from '../../constants/values';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {
  buildGoogleMapsDirectionsUrl,
  captureLogShare,
  getPlaceCoordinates,
  openMap,
} from '../../utils';

export const DetailCard = props => {
  const coordinates = getPlaceCoordinates(props.item);
  const isOpen = props.item.opening_hours?.open_now ?? props.item.open_now;

  const onShare = async (title, message) => {
    try {
      const result = await Share.share({message, title});
      if (result.action === Share.sharedAction) {
        captureLogShare(`sharing via ${result.activityType}`);
      }
    } catch (error) {
      Alert.alert('Alert', error.message);
    }
  };

  return (
    <View style={styles.mainContainer}>
      {/* Top section: name + address + km */}
      <View style={styles.topRow}>
        <View style={styles.avatarWrap}>
          <Icon name="place" size={26} color={color.primary} />
        </View>
        <View style={styles.txtContainer}>
          <Text style={styles.name} numberOfLines={2}>{props.item.name}</Text>
          <Text style={styles.address} numberOfLines={2}>{props.item.vicinity}</Text>
        </View>
        <View style={styles.kmBadge}>
          <Text style={styles.kmValue}>{props.item.km}</Text>
          <Text style={styles.kmLabel}>KM</Text>
        </View>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Status + actions row */}
      <View style={styles.actionsRow}>
        {/* Open Now badge */}
        <View style={[styles.statusBadge, isOpen ? styles.statusOpen : styles.statusClosed, {flex: 0}]}>
          <View style={[styles.statusDot, {backgroundColor: isOpen ? '#22C55E' : '#EF4444'}]} />
          <Text style={[styles.statusTxt, {color: isOpen ? '#16A34A' : '#DC2626'}]}>
            {isOpen ? 'Open Now' : 'Closed'}
          </Text>
        </View>

        <View style={styles.actionBtns}>
          {/* Call */}
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => props.proceedForCalling(props.item.place_id)}>
            <Image style={styles.actionImg} source={CALL_DIRECTION_ICON.call} />
            <Text style={styles.actionLabel}>Call</Text>
          </TouchableOpacity>

          {/* Navigate */}
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => openMap(coordinates?.latitude, coordinates?.longitude, props.item.name)}>
            <Image style={styles.actionImg} source={CALL_DIRECTION_ICON.direction} />
            <Text style={styles.actionLabel}>Navigate</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom divider */}
      <View style={styles.divider} />

      {/* Like / Share footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.footerBtn}
          onPress={() => props.proceedForBookmark(props.item)}>
          <Icon
            name={props.favourite ? 'delete' : 'favorite'}
            size={20}
            color={props.favourite ? '#EF4444' : (props.item.bookmark ? color.secondary : '#B0B8C8')}
          />
          <Text style={[styles.footerTxt, props.item.bookmark && !props.favourite && {color: color.secondary}]}>
            {props.favourite ? 'Delete' : 'Like'}
          </Text>
        </TouchableOpacity>

        <View style={styles.footerDivider} />

        <TouchableOpacity
          style={styles.footerBtn}
          onPress={() =>
            onShare(
              props.item.name,
              props.item.name +
                '\n' +
                props.item.vicinity +
                '\n' +
                buildGoogleMapsDirectionsUrl(coordinates?.latitude, coordinates?.longitude),
            )
          }>
          <Icon name="share" size={20} color="#64748B" />
          <Text style={styles.footerTxt}>Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    marginHorizontal: 12,
    marginVertical: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8EDF2',
    overflow: 'hidden',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 14,
    gap: 10,
  },
  avatarWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#EBF4FF',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  txtContainer: {
    flex: 1,
  },
  name: {
    color: '#1A1A2E',
    fontFamily: VALUES.boldFont,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
    lineHeight: 20,
  },
  address: {
    color: '#64748B',
    fontFamily: VALUES.regularFont,
    fontSize: 12,
    lineHeight: 17,
  },
  kmBadge: {
    alignItems: 'center',
    backgroundColor: '#EBF4FF',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    flexShrink: 0,
  },
  kmValue: {
    color: color.primary,
    fontFamily: VALUES.boldFont,
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 22,
  },
  kmLabel: {
    color: color.primary,
    fontSize: 10,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 10,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    gap: 6,
    alignSelf: 'flex-start',
    borderWidth: 1,
  },
  statusOpen: {
    backgroundColor: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  statusClosed: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusTxt: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  actionBtns: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  actionImg: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
  },
  actionLabel: {
    fontSize: 10,
    color: '#475569',
    marginTop: 3,
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
    gap: 6,
  },
  footerDivider: {
    width: 1,
    height: 20,
    backgroundColor: '#E8EDF2',
  },
  footerTxt: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
});
