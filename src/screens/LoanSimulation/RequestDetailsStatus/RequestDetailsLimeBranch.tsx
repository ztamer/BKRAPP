import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Platform,
  TouchableOpacity,
  Animated,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { BaseButton, ImageVariant } from '@/components/atoms';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';

import {
  BankIconRequest,
  DropDownArrowIconRequestDetails,
  EditIcon,
  FabBadgeIcon,
  FabFileIcon,
  InfoIcon,
  LocationRequest,
} from '@/components/atoms/Icons';

import { Pages } from '@/enums/Pages';
import { Spacer } from '@/components/molecules';

export default function RequestDetailsLimeBranch({ navigation }: any) {
  const { fonts, layout, gutters } = useTheme();
  const [isExpanded, setIsExpanded] = useState(false);
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(rotateAnim, {
      toValue: isExpanded ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isExpanded, rotateAnim]);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <ScrollView>
      <View
        style={[
          styles.buttonContainer,
          {
            backgroundColor: '#F8EBDC',
            paddingVertical: 10,
            margin: 10,
          },
        ]}>
        <BankIconRequest />
        <Text style={styles.buttonText}>
          Visit nearest Lime branch{' '}
          <Text style={[fonts.bold]}>within 30 days.</Text>
        </Text>
      </View>
      <View style={styles.container}>
        <View style={styles.congratulationContainer}>
          <Text
            style={[
              fonts.size_20,
              fonts.bold,
              { lineHeight: moderateScale(28) },
            ]}>
            Congratulations, Ali! Your loan has been approved!
          </Text>

          <Text style={[fonts.size_16]}>Approved loan amount</Text>
          <View style={[layout.row]}>
            <Text style={[fonts.size_40, fonts.bold]}>
              92,564 <Text style={[fonts.size_20, fonts.bold]}>EGP</Text>
            </Text>
            <ImageVariant
              source={require('@/__mocks__/images/calculator/calculatorIllustration.png')}
              resizeMode={'contain'}
              style={[
                {
                  width: moderateScale(100),
                  right: moderateScale(-25),
                },
              ]}
            />
          </View>
        </View>

        <Text
          style={[
            fonts.size_16,
            { lineHeight: moderateScale(24), color: '#565656' },
            gutters.marginHorizontal_10,
          ]}>
          Please visit the nearest Lime branch{' '}
          <Text style={[fonts.bold]}>before 20 Oct. </Text>
          with the following documents:
        </Text>

        <View style={styles.documentContainerStyle}>
          <View style={styles.documentStyle}>
            <FabBadgeIcon style={{ height: 24, width: 24 }} />
            <Text style={[fonts.bold, fonts.size_16]}>
              Valid personal National ID
            </Text>
          </View>
          <View style={styles.documentStyle}>
            <FabFileIcon style={{ height: 24, width: 24 }} />
            <Text style={[fonts.bold, fonts.size_16]}>
              Original school payment request
            </Text>
            <InfoIcon style={{ alignSelf: 'center' }} height={15} width={15} />
          </View>
        </View>

        <View
          style={[layout.fullWidth, { height: 4, backgroundColor: '#DEEBED' }]}
        />

        <View style={styles.container}>
          <View style={styles.headerDetails}>
            <Text style={styles.headerText}>Loan details</Text>
            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.editText}>Edit Plan</Text>
              <EditIcon />
            </TouchableOpacity>
          </View>

          <View style={styles.details}>
            <View style={styles.row}>
              <Text style={styles.labelDetails}>Requested loan amount</Text>
              <Text style={styles.value}>90,000 EGP</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.labelDetails}>Admin fee (2.5%)</Text>
              <Text style={styles.value}>2,564 EGP</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.labelDetails}>
                Total loan amount <InfoIcon />
              </Text>
              <Text style={styles.valueDetails}>92,564 EGP</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.labelDetails}>
                Interest rate <InfoIcon />
              </Text>
              <Text style={styles.valueDetails}>8%</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.labelDetails}>Loan duration</Text>
              <Text style={styles.valueDetails}>6 months</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Monthly installment</Text>
              <Text style={styles.valueDetails}>16,800 EGP</Text>
            </View>
          </View>
        </View>

        <View
          style={[
            layout.fullWidth,
            { height: 4, backgroundColor: '#DEEBED' },
            gutters.marginTop_15,
          ]}
        />
        <View style={styles.boxContainer}>
          <View style={styles.card}>
            <View style={styles.headerDetails}>
              <Text style={styles.header}>Request details</Text>
              <TouchableOpacity onPress={() => setIsExpanded(!isExpanded)}>
                <Animated.View style={{ transform: [{ rotate }] }}>
                  <DropDownArrowIconRequestDetails />
                </Animated.View>
              </TouchableOpacity>
            </View>

            {isExpanded && (
              <View>
                <View style={styles.detailRow}>
                  <Text style={styles.label}>School name</Text>
                  <Text style={styles.value}>AIS</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.label}>Student name</Text>
                  <Text style={styles.value}>Youssef Ali</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.label}>Current student grade</Text>
                  <Text style={styles.value}>Grade 6</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.label}>Application date</Text>
                  <Text style={styles.value}>3 Feb 2024</Text>
                </View>
              </View>
            )}
          </View>
        </View>
      </View>
      <View style={[layout.fullWidth, layout.center, gutters.marginTop_30]}>
        <BaseButton
          labelStyle={{ color: '#C3D72D' }}
          type={'darkPrimary'}
          leftIcon={<LocationRequest />}
          width={moderateScale(350)}
          onPress={() => {
            navigation.navigate(Pages.BRANCH_LOCATOR_SCREEN);
          }}
          label={'Find Nearest Branch'}
        />
      </View>
      <Spacer height={moderateScale(100)} />
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    padding: moderateScale(10),
    flexDirection: 'column',
    gap: moderateScale(15),
  },
  congratulationContainer: {
    backgroundColor: 'white',
    flexDirection: 'column',
    marginHorizontal: moderateScale(10),
    gap: moderateScale(15),
    padding: moderateScale(15),
    borderRadius: moderateScale(20),
    ...Platform.select({
      ios: {
        shadowColor: '#F8FCFC',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  boxContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    padding: moderateScale(10),
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    color: '#666',
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCEAD8',
    padding: moderateScale(7),
    gap: 10,
    borderRadius: 15,
    alignSelf: 'center',
    marginVertical: moderateScale(25),
  },
  icon: {
    marginRight: 10,
  },
  buttonText: {
    fontSize: 15,
    color: '#333',
    flex: 1,
  },
  documentContainerStyle: {
    marginHorizontal: moderateScale(10),
    gap: moderateScale(10),
    marginBottom: 20,
  },
  documentStyle: {
    flexDirection: 'row',
    gap: moderateScale(10),
  },
  containerDetails: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    margin: 15,
  },
  headerDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editText: {
    color: '#005F6A',
    fontWeight: 'bold',
    marginRight: 5,
  },
  details: {
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  labelDetails: {
    color: '#666',
    fontSize: 16,
  },
  valueDetails: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
