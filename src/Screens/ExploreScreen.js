import React, {useState, useEffect, useRef} from 'react';
import {View, Text, StyleSheet, Image, ActivityIndicator, TextInput} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';

import {SafeAreaView} from 'react-native-safe-area-context';
import VALUES from '../constants/values';

import {FlatList} from 'react-native-gesture-handler';
import {MenuList, PRE_LOGIN_SCREEN} from '../constants/images';

import {color} from '../constants/color';
import {TEXT} from '../constants/text';
import {
  captureCustomEvent,
  captureScreenLoader,
  captureSearch,
  fetchCurrentLocation,
  isEmptyObj,
  toTitleCase,
} from '../utils';
import {TouchableWithoutFeedback} from 'react-native';

export const ExploreScreen = props => {
  const [search, setSearch] = useState('');
  const [menuList, setMenuList] = useState(MenuList);
  const [currentAddress, setCurrentAddress] = useState('');
  const [locationLoading, setLocationLoading] = useState(true);
  const reff = useRef(null);

  const loadCurrentLocation = () => {
    setLocationLoading(true);
    fetchCurrentLocation(
      async position => {
        try {
          const {latitude, longitude} = position.coords;
          const response = await fetch(
            `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${TEXT.GOOGLE_API_KEY}`,
          );
          const data = await response.json();
          if (data.results && data.results.length > 0) {
            const components = data.results[0].address_components;
            const locality = components.find(c =>
              c.types.includes('locality'),
            );
            const area = components.find(c =>
              c.types.includes('sublocality') || c.types.includes('neighborhood'),
            );
            const label = area?.long_name
              ? `${area.long_name}, ${locality?.long_name || ''}`
              : locality?.long_name || data.results[0].formatted_address;
            setCurrentAddress(label);
          } else {
            console.warn('Reverse geocode returned no results:', data.status);
          }
        } catch (e) {
          console.warn('Reverse geocode failed:', e);
        }
        setLocationLoading(false);
      },
      () => setLocationLoading(false),
    );
  };

  useEffect(() => {
    loadCurrentLocation();
  }, []);

  const updateSearch = e => {
    // console.log(e);
    let menus = [];

    setSearch(e);
    menus = MenuList.filter(item =>
      item.title.toLowerCase().includes(e.toLowerCase()),
    );
    if (menus.length === 0) {
      menus = [{title: e, img: PRE_LOGIN_SCREEN.appLogo}];
    }

    captureSearch(e.toLowerCase());

    setMenuList(menus);
  };

  useEffect(() => {
    captureScreenLoader('Explore Screen', 'Explore Screen');
  }, []);

  const getInfo = key => {
    captureCustomEvent('scroll to top', {
      type: 'user click on a to z for scroll to top',
    });
    if (key === 'a to z') {
      reff.current.scrollToOffset({animated: true, offset: 0});
    } else {
      props.navigation.navigate('Detail', {title: key});
    }
    console.log(key);
  };

  const renderCard = (cardItem) => {
    if (!cardItem || isEmptyObj(cardItem)) return null;
    return (
      <TouchableWithoutFeedback onPress={() => getInfo(cardItem.title)}>
        <View style={styles.card}>
          <View style={styles.imgWrap}>
            <Image style={styles.img} source={cardItem.img} />
          </View>
          <View style={styles.cardTextWrap}>
            <Text style={styles.txt} numberOfLines={1}>
              {toTitleCase(cardItem.title)}
            </Text>
            {cardItem.desc ? (
              <Text style={styles.cardDesc} numberOfLines={1}>
                {cardItem.desc}
              </Text>
            ) : null}
          </View>
          <Icon name="chevron-right" size={20} color="#C5C5C5" />
        </View>
      </TouchableWithoutFeedback>
    );
  };

  const renderItem = ({item}) => {
    if (!isEmptyObj(item)) {
      if (Object.keys(item).length === 2) {
        return (
          <>
            {renderCard(item.item1)}
            {item.item2 && renderCard(item.item2)}
          </>
        );
      } else {
        return renderCard(item.item1);
      }
    }
  };
  const formatData = data => {
    var formattedArr = [];
    // console.log(data.length);
    data.map((item, index) => {
      if (formattedArr.length > 0) {
        var value = formattedArr[formattedArr.length - 1];

        if (Object.keys(value).length === 2) {
          let counter = Object.keys(value).map(key => {
            let counter = true;
            if (value[key].title === item.title) {
              counter = false;
            }
            return counter;
          });
          if (counter[0] === true) {
            formattedArr.push({item1: data[index + 1]});
          }
        } else {
          let counter = Object.keys(value).map(key => {
            let counter = true;
            if (value[key].title === item.title) {
              counter = false;
            }
            return counter;
          });
          // console.log('out loop', counter);
          if (counter[0] === true) {
            formattedArr.push({item1: item, item2: data[index + 1]});
          }
        }
      } else {
        formattedArr.push({item1: item});
      }
    });
    return formattedArr;
  };

  return (
    <SafeAreaView style={styles.exploreContainer}>
      <View style={styles.searchContainer}>
        <TouchableWithoutFeedback onPress={loadCurrentLocation}>
          <View style={styles.locationRow}>
            <View style={styles.locationIconWrap}>
              <Icon name="location-on" size={16} color={color.white} />
            </View>
            <View style={styles.locationTextWrap}>
              <Text style={styles.locationLabel}>Your Location</Text>
              {locationLoading ? (
                <ActivityIndicator size="small" color={color.primary} />
              ) : (
                <Text style={styles.locationText} numberOfLines={1}>
                  {currentAddress || 'Location unavailable'}
                </Text>
              )}
            </View>
            <Icon name="keyboard-arrow-down" size={20} color={color.grey} />
          </View>
        </TouchableWithoutFeedback>
        <View style={styles.searchInputWrap}>
          <Ionicons name="search" size={18} color={color.primary} style={styles.searchInputIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search nearby places..."
            placeholderTextColor={color.grey}
            value={search}
            onChangeText={updateSearch}
            returnKeyType="search"
          />
          {search.length > 0 && (
            <Ionicons
              name="close-circle"
              size={18}
              color={color.grey}
              onPress={() => updateSearch('')}
              style={styles.searchClearIcon}
            />
          )}
        </View>
      </View>
      <View style={styles.listContainer}>
        <FlatList
          ref={reff}
          data={formatData(menuList)}
          renderItem={renderItem}
          keyExtractor={(item, index) =>
            `${item.item1?.title || 'item'}-${index}`
          }
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  exploreContainer: {
    flex: 1,
    marginHorizontal: VALUES.miniHorizontalMargin,
  },
  searchContainer: {
    marginTop: 0,
    marginBottom: 8,
    backgroundColor: color.white,
    borderRadius: 14,
    paddingHorizontal: 8,
    paddingTop: 10,
    paddingBottom: 4,
    // borderWidth: 1,
    // borderColor: '#E0E0E0',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 6,
    marginBottom: 4,
  },
  locationIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: color.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  locationTextWrap: {
    flex: 1,
  },
  locationLabel: {
    fontSize: 11,
    color: color.grey,
    marginBottom: 1,
  },
  locationText: {
    fontSize: 13,
    color: color.black,
    fontFamily: VALUES.boldFont,
  },
  searchInputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F6F9',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginHorizontal: 2,
    marginBottom: 4,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  searchInputIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: color.black,
    padding: 0,
    margin: 0,
  },
  searchClearIcon: {
    marginLeft: 6,
  },
  searchBarText: {
    color: color.black,
    fontSize: 14,
  },
  listContainer: {
    flex: 1,
    backgroundColor: color.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    overflow: 'hidden',
    marginTop: 2,
  },
  splitContainer: {
    flexDirection: 'row',
  },
  card: {
    backgroundColor: color.white,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  imgWrap: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#E8F4FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    flexShrink: 0,
  },
  img: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },
  cardTextWrap: {
    flex: 1,
  },
  txt: {
    color: '#1A1A2E',
    fontFamily: VALUES.boldFont,
    fontSize: 14,
    letterSpacing: 0.1,
    marginBottom: 2,
  },
  cardDesc: {
    color: color.grey,
    fontSize: 12,
    lineHeight: 16,
  },
});
