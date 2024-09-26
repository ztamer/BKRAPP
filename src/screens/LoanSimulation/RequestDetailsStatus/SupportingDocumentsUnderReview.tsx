import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Platform,
  TouchableOpacity,
  Animated,
  SectionList,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';

import {
  DropDownArrowIconRequestDetails,
  InfoIcon,
  PropertyIcon,
  WaitingIcon,
} from '@/components/atoms/Icons';

import { Spacer } from '@/components/molecules';
import SupportingDocs from '../SupportingDocs/SupportingDocs';

const DOCUMENTS = [
  {
    title: 'Property Details',
    data: ['Property Deed', 'Purchase Agreement', 'Survey Report'],
  },
  {
    title: 'License Cards',
    data: ['Driver’s License', 'Business License', 'Health Permit'],
  },
];

export default function SupportingDocumentsUnderReview() {
  const { fonts, layout, gutters } = useTheme();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isExpandedRequestDetails, setIsExpandedRequestDetails] =
    useState(false);
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const rotateAnimRequestDetails = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(rotateAnim, {
      toValue: isExpanded ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isExpanded, rotateAnim]);

  useEffect(() => {
    Animated.timing(rotateAnimRequestDetails, {
      toValue: isExpandedRequestDetails ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isExpandedRequestDetails, rotateAnimRequestDetails]);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const rotateDetails = rotateAnimRequestDetails.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <ScrollView>
      <View
        style={[
          styles.buttonContainer,
          {
            backgroundColor: '#DEEBED',
            paddingVertical: 10,
            margin: 10,
          },
        ]}>
        <WaitingIcon />
        <Text style={styles.buttonText}>
          Your supporting documents are currently being reviewed.
        </Text>
      </View>

      <View style={styles.container}>
        <Text style={styles.header}>Loan details</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Requested loan amount</Text>
          <Text style={styles.value}>90,000 EGP</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Admin fee (2.5%)</Text>
          <Text style={styles.value}>2,564 EGP</Text>
        </View>

        <View style={styles.row}>
          <View style={styles.labelWithIcon}>
            <Text style={styles.label}>Total loan amount</Text>
            <InfoIcon width={16} height={16} style={styles.icon} />
          </View>
          <Text style={styles.value}>92,564 EGP</Text>
        </View>

        <View style={styles.row}>
          <View style={styles.labelWithIcon}>
            <Text style={styles.label}>Interest rate</Text>
            <InfoIcon width={16} height={16} style={styles.icon} />
          </View>
          <Text style={styles.value}>8%</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Loan duration</Text>
          <Text style={styles.value}>6 months</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Monthly installment</Text>
          <Text style={styles.value}>16,800 EGP</Text>
        </View>
      </View>

      <View style={styles.container}>
        <View
          style={[layout.fullWidth, { height: 4, backgroundColor: '#DEEBED' }]}
        />
        <View style={styles.boxContainer}>
          <View style={styles.card}>
            <View style={[styles.headerDetails]}>
              <Text style={[styles.header, gutters.marginVertical_16]}>
                Request Details
              </Text>
              <TouchableOpacity
                onPress={() =>
                  setIsExpandedRequestDetails(!isExpandedRequestDetails)
                }>
                <Animated.View
                  style={{ transform: [{ rotate: rotateDetails }] }}>
                  <DropDownArrowIconRequestDetails />
                </Animated.View>
              </TouchableOpacity>
            </View>

            {isExpandedRequestDetails && (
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

      <View
        style={[layout.fullWidth, { height: 4, backgroundColor: '#DEEBED' }]}
      />

      <View
        style={[
          styles.headerDetails,
          gutters.marginHorizontal_10,
          gutters.marginTop_40,
        ]}>
        <Text style={styles.header}>Supporting documents</Text>
        <TouchableOpacity onPress={() => setIsExpanded(!isExpanded)}>
          <Animated.View style={{ transform: [{ rotate }] }}>
            <DropDownArrowIconRequestDetails />
          </Animated.View>
        </TouchableOpacity>
      </View>
      {isExpanded && (
        <View style={[gutters.marginHorizontal_15]}>
          <SectionList
            sections={DOCUMENTS}
            keyExtractor={item => item}
            renderItem={({ item }) => (
              <View key={item} style={[styles.headerDetails]}>
                <Text style={[fonts.size_16, { color: '#565656' }]}>
                  {item}
                </Text>
                <PropertyIcon />
              </View>
            )}
            renderSectionHeader={({ section: { title } }) => (
              <View key={title} style={[gutters.marginVertical_20]}>
                <Text style={[fonts.bold, fonts.size_16]}>{title}</Text>
              </View>
            )}
          />
        </View>
      )}
      <View style={[gutters.marginHorizontal_15]}>
        <SupportingDocs />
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
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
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
    marginLeft: 5,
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
  labelWithIcon: {
    fontSize: 16,
    color: '#666',
    flexDirection: 'row',
    alignItems: 'center',
  },
});
