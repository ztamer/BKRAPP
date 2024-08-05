import { Dim, moderateScale } from '@/helpers/dim';
import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  Keyboard,
  Modal,
  StyleProp,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useTheme } from '@/theme';
import {
  ArrowPointIcon,
  CloseIcon,
  SearchIcon,
} from '@/components/atoms/Icons';
import { TestIDs } from '@/enums/TestIDs';

type DataType = {
  key?: string | number;
  value?: string | number;
  disabled?: boolean | undefined;
};

type T = string | number | DataType | undefined;

type SelectListProps = {
  setSelected: (selected: T) => void;
  placeholder?: string;
  boxStyles?: any;
  inputStyles?: any;
  dropdownStyles?: any;
  dropdownItemStyles?: any;
  dropdownTextStyles?: any;
  dropdownSelectedTextStyles?: any;
  maxHeight?: number;
  maxWidth?: number;
  data: DataType[];
  defaultOption?: DataType;
  searchIcon?: boolean | JSX.Element;
  arrowIcon?: boolean | JSX.Element;
  closeIcon?: boolean | JSX.Element;
  search?: boolean;
  searchPlaceholder?: string;
  notFoundText?: string;
  disabledItemStyles?: any;
  dropdownSelectedItemStyles?: any;
  disabledTextStyles?: any;
  onSelect?: () => void;
  save?: 'key' | 'value';
  dropdownShown?: boolean;
  fontFamily?: string;
  itemHeight?: number;
  visibleItemCount?: number;
};

const DEFAULT_DROPDOWN_CONTAINER = moderateScale(45);

const DropDownSelectBox: React.FC<SelectListProps> = props => {
  const {
    setSelected,
    placeholder,
    boxStyles,
    inputStyles,
    dropdownStyles,
    dropdownItemStyles,
    dropdownSelectedItemStyles,
    dropdownTextStyles,
    maxHeight,
    maxWidth,
    data,
    defaultOption,
    searchIcon = false,
    arrowIcon = false,
    closeIcon = false,
    search = true,
    searchPlaceholder = 'search',
    notFoundText = 'No data found',
    disabledItemStyles,
    disabledTextStyles,
    onSelect = () => {},
    save = 'key',
    dropdownShown = false,
    fontFamily,
    itemHeight = 55,
    visibleItemCount = 2,
    dropdownSelectedTextStyles,
  } = props;
  const oldOption = React.useRef<T>(undefined);
  const { layout, common, gutters, borders, backgrounds } = useTheme();
  const [firstRender, setFirstRender] = React.useState<boolean>(true);
  const [selectedValue, setSelectedValue] = React.useState<any>('');
  const [height, setHeight] = React.useState<number>(maxHeight ?? 150);
  const [width, setWidth] = React.useState<number>(maxWidth ?? 250);
  const [filteredData, setFilteredData] = React.useState(data);
  const [modalPosition, setModalPosition] = useState<{
    top: number;
    left: number;
    right: number;
  }>({ top: 0, left: 0, right: 0 });
  const [modalVisible, setModalVisible] = useState(dropdownShown);
  const viewRef = React.useRef<View | null>(null);

  React.useEffect(() => {
    setFilteredData(data);
  }, [data]);

  React.useEffect(() => {
    if (firstRender) {
      setFirstRender(false);
      return;
    }
    onSelect();
  }, [selectedValue, firstRender]);

  React.useEffect(() => {
    if (!firstRender && defaultOption && defaultOption.key !== undefined) {
      oldOption.current = defaultOption.key;
      setSelected(defaultOption.key);
      setSelectedValue(
        defaultOption.value !== undefined ? defaultOption.value : '',
      );
    }
    if (defaultOption && firstRender && defaultOption.key !== undefined) {
      oldOption.current = defaultOption.key;
      setSelected(defaultOption.key);
      setSelectedValue(
        defaultOption.value !== undefined ? defaultOption.value : '',
      );
    }
  }, [defaultOption]);

  React.useEffect(() => {
    if (!firstRender) {
      if (dropdownShown) showDropDown();
      else hideDropDown();
    }
  }, [dropdownShown]);
  const showDropDown = () => {
    setModalVisible(true);
  };

  const hideDropDown = () => {
    setModalVisible(false);
  };
  const calculateModalPosition = () => {
    if (viewRef.current) {
      viewRef.current.measure(
        (_x, _y, modalWidth, modalHeight, pageX, pageY) => {
          const screenWidth = Dimensions.get('window').width;
          const maxModalWidth = screenWidth - pageX;
          const maxModalHeight = itemHeight * visibleItemCount;
          setModalPosition({
            top: pageY + modalHeight + 10,
            left: pageX,
            right: maxModalWidth,
          });
          setWidth(modalWidth);
          setHeight(maxModalHeight + 20);
        },
      );
    }
  };

  useEffect(() => {
    if (modalVisible) {
      calculateModalPosition();
    }
  }, [modalVisible]);
  return (
    <View style={layout.relative}>
      {modalVisible && search ? (
        <View
          testID={TestIDs.SEARCH_ICON}
          style={[
            gutters.paddingHorizontal_18,
            gutters.paddingVertical_10,
            borders.rounded_8,
            borders.w_1,
            layout.z10,
            layout.row,
            layout.justifyBetween,
            common.borderSecondaryReset,
            backgrounds.light,
            {
              width: maxWidth ?? Dim.getHorizontalDimension(220),
            },
            boxStyles,
          ]}>
          <View style={[layout.row, layout.center, layout.itemsCenter]}>
            {!searchIcon ? (
              <View
                style={[
                  layout.center,
                  layout.rotate90Inverse as StyleProp<ViewStyle>,
                ]}>
                <SearchIcon />
              </View>
            ) : (
              searchIcon
            )}

            <TextInput
              placeholder={searchPlaceholder}
              onChangeText={(val: string) => {
                const result = data.filter((item: DataType) => {
                  const valInter = val.toLowerCase();
                  const row = item.value?.toString().toLowerCase();
                  return row && row.includes(valInter);
                });
                setFilteredData(result);
              }}
              style={[
                layout.flex_1,
                {
                  height: Dim.getDimension(20),
                  width: maxWidth ?? Dim.getHorizontalDimension(220),
                  fontFamily,
                },
                inputStyles,
              ]}
              testID={TestIDs.DROPDOWN_SEARCH_INPUT}
            />
            <TouchableOpacity
              onPress={() => hideDropDown()}
              testID={TestIDs.DROPDOWN_CLOSE_BUTTON}>
              {!closeIcon ? (
                <View
                  style={[
                    layout.center,
                    layout.rotate90Inverse as StyleProp<ViewStyle>,
                  ]}>
                  <CloseIcon />
                </View>
              ) : (
                closeIcon
              )}
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View
          ref={viewRef}
          testID={TestIDs.DROPDOWN_INPUT_PLACEHOLDER}
          style={[
            gutters.paddingHorizontal_5,
            borders.rounded_8,
            common.borderOne,
            layout.row,
            layout.z10,
            layout.justifyBetween,
            layout.itemsCenter,
            common.borderSecondaryReset,
            backgrounds.light,
            {
              height: DEFAULT_DROPDOWN_CONTAINER,
              width: maxWidth ?? Dim.getHorizontalDimension(220),
            },
            boxStyles,
          ]}
          onTouchEnd={() => {
            if (!modalVisible) {
              Keyboard.dismiss();
              showDropDown();
            } else {
              hideDropDown();
            }
          }}>
          <Text
            testID={TestIDs.DROPDOWN_INPUT_TEXT_PLACEHOLDER}
            style={[{ fontFamily }, inputStyles]}>
            {selectedValue === ''
              ? placeholder || 'Select option'
              : selectedValue}
          </Text>
          {!arrowIcon ? (
            <View
              testID={TestIDs.ARROW_POINT_ICON}
              style={[
                layout.center,
                layout.rotate90Inverse as StyleProp<ViewStyle>,
                modalVisible && (layout.rotate90 as StyleProp<ViewStyle>),
                gutters.padding_5,
              ]}>
              <ArrowPointIcon
                width={moderateScale(18)}
                height={moderateScale(18)}
              />
            </View>
          ) : (
            arrowIcon
          )}
        </View>
      )}
      <Modal
        testID={TestIDs.DROPDOWN_MODAL}
        animationType={'fade'}
        transparent
        visible={modalVisible}
        onRequestClose={hideDropDown}
        onShow={calculateModalPosition}
        style={{
          top: modalPosition.top,
          left: modalPosition.left,
          right: modalPosition.right,
          height,
          width,
        }}>
        <TouchableOpacity onPress={hideDropDown} style={layout.flex_1}>
          <View
            style={[
              borders.rounded_8,
              common.borderSecondaryReset,
              borders.w_1,
              backgrounds.light,
              layout.absolute,
              gutters.padding_5,
              {
                top: modalPosition.top,
                left: modalPosition.left,
                right: modalPosition.right,
                height,
                width,
              },
              dropdownStyles,
            ]}>
            <ScrollView nestedScrollEnabled>
              {filteredData.length >= 1 ? (
                filteredData.map((item: DataType, index: number) => {
                  const key = item.key ?? item.value ?? item;
                  const value = item.value ?? item;
                  const disabled = item.disabled ?? false;
                  const isSelected = selectedValue === value;
                  if (disabled) {
                    return (
                      <TouchableOpacity
                        style={[
                          layout.rowHCenter,
                          common.backgroundTertiaryReset10,
                          gutters.paddingHorizontal_10,
                          { height: itemHeight },
                          disabledItemStyles,
                        ]}
                        key={index}
                        onPress={() => {}}>
                        <Text style={[{ fontFamily }, disabledTextStyles]}>
                          {String(value)}
                        </Text>
                      </TouchableOpacity>
                    );
                  }
                  if (isSelected) {
                    return (
                      <TouchableOpacity
                        style={[
                          gutters.paddingHorizontal_10,
                          gutters.paddingVertical_10,
                          common.backgroundTertiaryReset10,
                          borders.rounded_8,
                          { height: itemHeight },
                          dropdownSelectedItemStyles,
                        ]}
                        key={index}>
                        <Text
                          style={[
                            { fontFamily },
                            gutters.paddingVertical_10,
                            dropdownSelectedTextStyles,
                          ]}>
                          {String(value)}
                        </Text>
                      </TouchableOpacity>
                    );
                  }
                  return (
                    <TouchableOpacity
                      style={[
                        gutters.paddingHorizontal_10,
                        gutters.paddingVertical_5,
                        { height: itemHeight },
                        dropdownItemStyles,
                      ]}
                      key={index}
                      onPress={() => {
                        if (save === 'value') {
                          setSelected(value);
                        } else {
                          setSelected(key);
                        }

                        setSelectedValue(value);
                        hideDropDown();
                        setTimeout(() => {
                          setFilteredData(data);
                        }, 20);
                      }}>
                      <Text
                        style={[
                          { fontFamily },
                          gutters.marginVertical_10,
                          dropdownTextStyles,
                        ]}>
                        {String(value)}
                      </Text>
                    </TouchableOpacity>
                  );
                })
              ) : (
                <TouchableOpacity
                  style={[
                    gutters.paddingHorizontal_10,
                    gutters.paddingVertical_5,
                    dropdownItemStyles,
                  ]}
                  onPress={() => {
                    setSelected(undefined);
                    setSelectedValue('');
                    hideDropDown();
                    setTimeout(() => setFilteredData(data), 20);
                  }}>
                  <Text style={[{ fontFamily }, dropdownTextStyles]}>
                    {String(notFoundText)}
                  </Text>
                </TouchableOpacity>
              )}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default DropDownSelectBox;
