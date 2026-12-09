import React, {useState, useEffect, useRef} from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';

import {SafeAreaView} from 'react-native-safe-area-context';
import VALUES from '../constants/values';
import {SearchBar} from 'react-native-elements';
import {FlatList} from 'react-native-gesture-handler';
import {MenuList, PRE_LOGIN_SCREEN} from '../constants/images';

import {color} from '../constants/color';
import {
  captureCustomEvent,
  captureScreenLoader,
  captureSearch,
  isEmptyObj,
  toTitleCase,
} from '../utils';
import {TouchableWithoutFeedback} from 'react-native';

export const ExploreScreen = props => {
  const [search, setSearch] = useState('');
  const [menuList, setMenuList] = useState(MenuList);
  const reff = useRef(null);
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

  const renderItem = ({item, index}) => {
    // console.log(item);
    if (Object.keys(item).length === 2) {
      if (index % 3 === 0) {
        // console.log('true', index);
        if (!isEmptyObj(item)) {
          return (
            <View style={styles.splitContainer}>
              <View style={styles.item1Container}>
                <TouchableWithoutFeedback
                  onPress={() => getInfo(item.item1.title)}>
                  <View
                    style={{
                      flex: 1,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <Image
                      style={styles.img}
                      source={item.item1 && item.item1.img}
                    />

                    <Text style={styles.txt}>
                      {item.item1 && toTitleCase(item.item1.title)}
                    </Text>
                  </View>
                </TouchableWithoutFeedback>
              </View>

              {item && item.item2 && (
                <View style={styles.item2Container}>
                  <TouchableWithoutFeedback
                    onPress={() => getInfo(item.item2.title)}>
                    <View
                      style={{
                        flex: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Image
                        style={styles.img}
                        source={item.item2 && item.item2.img}
                      />

                      <Text style={styles.txt}>
                        {item.item2 && toTitleCase(item.item2.title)}
                      </Text>
                    </View>
                  </TouchableWithoutFeedback>
                </View>
              )}
            </View>
          );
        }
      } else {
        // console.log('false', index);
        if (!isEmptyObj(item)) {
          return (
            <View style={styles.splitContainer}>
              <View style={styles.item11Container}>
                <TouchableWithoutFeedback
                  onPress={() => getInfo(item.item1.title)}>
                  <View
                    style={{
                      flex: 1,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <Image
                      style={styles.img}
                      source={item.item1 && item.item1.img}
                    />

                    <Text style={styles.txt}>
                      {item.item1 && toTitleCase(item.item1.title)}
                    </Text>
                  </View>
                </TouchableWithoutFeedback>
              </View>
              {item && item.item2 && (
                <View style={styles.item22Container}>
                  <TouchableWithoutFeedback
                    onPress={() => getInfo(item.item2.title)}>
                    <View
                      style={{
                        flex: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Image
                        style={styles.img}
                        source={item.item2 && item.item2.img}
                      />

                      <Text style={styles.txt}>
                        {item.item2 && toTitleCase(item.item2.title)}
                      </Text>
                    </View>
                  </TouchableWithoutFeedback>
                </View>
              )}
            </View>
          );
        }
      }
    } else {
      if (!isEmptyObj(item)) {
        return (
          <TouchableWithoutFeedback onPress={() => getInfo(item.item1.title)}>
            <View style={styles.itemContainer}>
              <Image style={styles.img} source={item.item1 && item.item1.img} />
              <View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Text style={styles.txt}>
                  {item.item1 && toTitleCase(item.item1.title)}
                </Text>
              </View>
            </View>
          </TouchableWithoutFeedback>
        );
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
        <SearchBar
          placeholder="Search ..."
          onChangeText={updateSearch}
          value={search}
          lightTheme={true}
          round={true}
        />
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
    marginVertical: VALUES.miniVerticalMargin,
  },
  listContainer: {
    flex: 1,
  },
  itemContainer: {
    flex: 1,
    padding: 10,
    flexDirection: 'row',
    backgroundColor: color.primary,
    borderRadius: 15,
    margin: 5,
  },
  itemFlexContainer: {
    flex: 1,
    padding: 15,
    flexDirection: 'row',
    backgroundColor: color.primary,
    borderRadius: 30,
    margin: 5,
  },
  img: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
  },
  txt: {
    color: color.dull_white,
    fontFamily: VALUES.boldFont,
    fontSize: VALUES.smallFontSize,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  splitContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  item1Container: {
    // width: '40%',
    padding: 10,
    flex: 1,

    backgroundColor: color.primary,
    borderRadius: 15,
    margin: 5,
  },
  item2Container: {
    // width: '60%',
    flex: 2,
    padding: 10,
    backgroundColor: color.primary,
    borderRadius: 15,

    margin: 5,
  },
  item11Container: {
    flex: 2,
    padding: 10,
    backgroundColor: color.primary,
    borderRadius: 15,
    margin: 5,
  },
  item22Container: {
    flex: 1,
    padding: 10,
    backgroundColor: color.primary,
    borderRadius: 15,
    margin: 5,
  },
});
