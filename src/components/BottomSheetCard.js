import React from 'react';
import {Alert, View, Text, StyleSheet, Share, TouchableOpacity} from 'react-native';
import {color} from '../constants/color';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {
  buildGoogleMapsDirectionsUrl,
  getPlaceCoordinates,
  openMap,
} from '../utils';

export const BottomSheetCard = props => {
  const coordinates = getPlaceCoordinates(props.item);

  const onShare = async () => {
    try {
      await Share.share({
        message:
          props.item.name +
          '\n' +
          props.item.vicinity +
          '\n' +
          buildGoogleMapsDirectionsUrl(coordinates?.latitude, coordinates?.longitude),
        title: props.item.name,
      });
    } catch (error) {
      Alert.alert('Alert', error.message);
    }
  };

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.9}
      onPress={() =>
        props.loadMarker &&
        props.loadMarker(
          props.item?.geometry?.location?.lat,
          props.item?.geometry?.location?.lng,
        )
      }>
      {/* Icon badge */}
      <View style={styles.iconWrap}>
        <Icon name="place" size={22} color={color.primary} />
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{props.item.name}</Text>
        <Text style={styles.address} numberOfLines={1}>{props.item.vicinity}</Text>
        {props.item.km != null && (
          <Text style={styles.km}>{props.item.km} km away</Text>
        )}
      </View>

      {/* Action buttons */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => props.proceedForCalling(props.item.place_id)}>
          <Icon name="call" size={18} color={color.primary} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => openMap(coordinates?.latitude, coordinates?.longitude, props.item.name)}>
          <Icon name="near-me" size={18} color="#475569" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => props.proceedForBookmark(props.item)}>
          <Icon
            name="favorite"
            size={18}
            color={props.item.bookmark ? color.secondary : '#B0B8C8'}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={onShare}>
          <Icon name="share" size={18} color="#475569" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 240,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginRight: 10,
    padding: 12,
    flexDirection: 'column',
    elevation: 0,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#E8EDF2',
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#EBF4FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  info: {
    marginBottom: 10,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 3,
  },
  address: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 2,
  },
  km: {
    fontSize: 11,
    color: color.primary,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 8,
    justifyContent: 'space-around',
  },
  actionBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
