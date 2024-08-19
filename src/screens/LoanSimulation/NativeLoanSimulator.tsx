import React, { useEffect, useRef, useState } from 'react';
import { Text, View, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { BaseText, ImageVariant, TextInputField } from '@/components/atoms';
import { Modals, Pages } from '@/enums/Pages';
import { useTranslation } from 'react-i18next';
import { Slider } from '@/components/organism';
import { CURRENCY } from '@/enums/Currencies';
import { toNumber } from 'lodash';
import { LoanSimulatorScreenProps } from '@/types/navigation';
import { CommonActions } from '@react-navigation/native';
import { Period } from '@/enums/TimeZoneUnit';
import { InfoIcon } from '@/components/atoms/Icons';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
  SafeScreen,
} from '@/components/template';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useDispatch, useSelector } from 'react-redux';
import { getCalculatorConfigAction } from '@/store/localStore/loanStore/action';
import { getCalculatorSelector } from '@/store/localStore/loanStore/selectors';

const NativeLoanSimulator = ({
  navigation,
}: LoanSimulatorScreenProps<Pages.NATIVE_LOAN_SIMULATION_SCREEN>) => {
  const { images, fonts, layout, gutters, borders, colors, backgrounds } =
    useTheme();
  const dispatch = useDispatch();
  const { t } = useTranslation(['loan']);
  const calculatorConfig = useSelector(getCalculatorSelector);
  const [displayedAmount, setDisplayedAmount] = useState(toNumber('100.000'));
  const [requestedAmount, setRequestedAmount] = useState<number>(
    toNumber('100.000'),
  );
  const infoModalRef = useRef<BottomSheetModal>(null);
  const TotalAmountModalRef = useRef<BottomSheetModal>(null);
  const [monthlyRate, setMonthlyRate] = useState<number>(0);
  const [tenur, setTenur] = useState<number>(3);
  const [isError, setIsError] = useState(false);
  const [interestRate] = useState<number>(12);
  const formatNumberWith3Decimals = (amount: number) => {
    const formattedNumber = amount.toFixed(2);
    return formattedNumber?.toString()?.replace('.', ','); // Remove trailing zeros
  };

  useEffect(() => {
    dispatch(getCalculatorConfigAction({ name: 'EDUCATION_LOAN' }));
  }, []);

  useEffect(() => {
    if (requestedAmount && tenur) {
      const paidAmount =
        requestedAmount + (requestedAmount * interestRate) / 100;
      setMonthlyRate(paidAmount / tenur);
    }
  }, [requestedAmount, tenur]);

  const extractFactor = (factorName: string) => {
    const factor: any = calculatorConfig?.factors?.find(
      // eslint-disable-next-line @typescript-eslint/no-shadow
      (factor: any) => factor?.name === factorName,
    );
    if (factor?.type === 'intervalFactor') {
      const { startValue, endValue } = factor;
      return { startValue, endValue };
    }

    return factor?.value;
  };

  const defaultValue = { startValue: 0, endValue: 0 };

  const { startValue = 0, endValue = 0 }: any =
    extractFactor('LA') ?? defaultValue;
  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
  const minValue = parseFloat(startValue);
  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
  const maxValue = parseFloat(endValue);

  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
  const minVal = parseInt(extractFactor('LT')?.startValue, 10);
  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
  const maxVal = parseInt(extractFactor('LT')?.endValue, 10);

  const handleUpdateAmount = (val: string) => {
    const amount = parseFloat(val);

    if (amount < minValue) {
      setIsError(true);
    } else if (amount > maxValue) {
      setIsError(true);
    } else {
      setIsError(false);
    }
    setDisplayedAmount(Number.isNaN(amount) ? 0 : amount);

    setRequestedAmount(Number.isNaN(amount) ? 0 : amount);
  };
  const backToHome = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      }),
    );
  };
  const closeBottomSheet = () => {
    if (infoModalRef.current) {
      infoModalRef.current.close();
    }
  };
  const closeTotalAmountBottomSheet = () => {
    if (TotalAmountModalRef.current) {
      TotalAmountModalRef.current.close();
    }
  };

  function calculateDynamicFormula(formula: string, params: any) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const keys = Object.keys(params);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const values = Object.values(params);

    // eslint-disable-next-line @typescript-eslint/no-implied-eval
    const dynamicFunc = new Function(...keys, `return ${formula};`);

    return dynamicFunc(...values);
  }

  const params = {
    LA: requestedAmount,
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    TI: parseFloat(extractFactor('TI')),
    LT: tenur,
  };

  const totalLoanAmount = parseFloat(
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/restrict-plus-operands
    calculateDynamicFormula(
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      calculatorConfig?.formulas[0]?.value,
      params,
    ) + 2.144,
  ).toFixed(2);

  return (
    <SafeScreen
      title={'Calculator'}
      style={{ backgroundColor: '#F9FBEA', position: 'relative' }}>
      <View
        testID={'brand-img-wrapper'}
        style={{
          height: 25,
          width: 100,
          position: 'absolute',
          left: 5,
          top: -45,
        }}>
        <ImageVariant
          testID={'brand-img'}
          style={[layout.fullHeight, layout.fullWidth]}
          source={images.completeLogo}
          sourceDark={images.completeLogo}
        />
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[layout.colVCenter, gutters.marginBottom_80]}>
          <View style={gutters.rowGap_24}>
            <View>
              <Text
                style={[
                  fonts.dark,
                  fonts.size_16,
                  fonts.textLeft,
                  gutters.marginVertical_10,
                  { color: '#565656' },
                ]}>
                {t('SimulatorScreen.Loan_Amount')}
              </Text>
              <TextInputField
                displayError={isError}
                errorMessage={`amount must be between ${
                  // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
                  !Number.isNaN(minValue) && minValue
                  // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
                } - ${!Number.isNaN(maxValue) && maxValue}`}
                customStyle={{
                  text: {
                    fontSize: 32,
                    fontWeight: 'bold',
                    backgroundColor: '#F9FBEA',
                  },
                  textContainer: {
                    backgroundColor: '#F9FBEA',
                    borderBottomWidth: 1,
                    borderBottomColor: 'black',
                    borderTopWidth: 0,
                    borderLeftWidth: 0,
                    borderRightWidth: 0,
                  },
                  container: {
                    backgroundColor: '#F9FBEA',
                  },
                }}
                rightAccessory={() => (
                  <Text
                    style={{
                      color: 'black',
                      fontWeight: 'bold',
                    }}>{`${CURRENCY.EGP}`}</Text>
                )}
                keyboardType={'numeric'}
                onChangeText={handleUpdateAmount}
                placeholder={'Requested Amount'}
                value={displayedAmount.toString()}
              />
            </View>
            <View>
              <Text
                style={[
                  fonts.dark,
                  fonts.size_16,
                  fonts.textLeft,
                  gutters.marginVertical_10,
                ]}>
                {t('SimulatorScreen.Tenure_Label')}
              </Text>
              <Slider
                // eslint-disable-next-line no-restricted-globals
                initialValue={isNaN(tenur) ? 0 : tenur}
                // eslint-disable-next-line no-restricted-globals
                max={!isNaN(maxVal) ? maxVal : 0}
                // eslint-disable-next-line no-restricted-globals
                min={!isNaN(minVal) ? minVal : 0}
                width={moderateScale(330)}
                label={Period.MONTH}
                displayInterval
                labelStyle={{ color: '#565656' }}
                onChange={newVal => setTenur(newVal.value)}
              />
            </View>
          </View>
          <View
            style={[
              backgrounds.light,
              gutters.marginTop_24,
              gutters.paddingBottom_16,
              borders.rounded_20,
              styles.container,
              { flex: 1 },
            ]}>
            <View style={[layout.row, gutters.marginVertical_10]}>
              <View
                style={[layout.row, gutters.marginHorizontal_16, { flex: 1 }]}>
                <Text
                  style={[
                    fonts.size_14,
                    fonts.textLeft,
                    { color: '#565656', flex: 1 },
                  ]}>
                  Requested loan amount
                </Text>
              </View>
              <View
                style={[
                  layout.row,
                  gutters.columnGap_5,
                  gutters.marginHorizontal_16,
                ]}>
                <Text
                  numberOfLines={1}
                  ellipsizeMode={'tail'}
                  style={[fonts.size_16, fonts.textDark, fonts.bold]}>
                  {formatNumberWith3Decimals(requestedAmount)}
                </Text>
                <Text style={[fonts.size_16, fonts.textDark, fonts.bold]}>
                  {CURRENCY.EGP}
                </Text>
              </View>
            </View>

            <View
              style={[
                layout.row,
                gutters.columnGap_80,
                gutters.marginVertical_10,
                { flex: 1 },
              ]}>
              <View
                style={[layout.row, gutters.marginHorizontal_16, { flex: 1 }]}>
                <Text
                  style={[
                    fonts.size_14,
                    fonts.textLeft,
                    { color: '#565656', flex: 1 },
                  ]}>
                  Admin fee (2.5%)
                </Text>
              </View>
              <View
                style={[
                  layout.row,
                  gutters.columnGap_5,
                  gutters.marginHorizontal_16,
                ]}>
                <Text
                  numberOfLines={1}
                  ellipsizeMode={'tail'}
                  style={[fonts.size_16, fonts.textDark, fonts.bold]}>
                  2,144
                </Text>
                <Text style={[fonts.size_16, fonts.textDark, fonts.bold]}>
                  {CURRENCY.EGP}
                </Text>
              </View>
            </View>

            <View style={[layout.row, gutters.marginVertical_10]}>
              <View
                style={[
                  layout.row,
                  gutters.columnGap_10,
                  gutters.marginHorizontal_16,
                  { flex: 1 },
                ]}>
                <Text
                  style={[fonts.size_14, fonts.textLeft, { color: '#565656' }]}>
                  Total loan amount
                </Text>
                <InfoIcon
                  fill={colors.primaryLimeDark}
                  onPress={() => TotalAmountModalRef?.current?.present()}
                />
              </View>

              <View
                style={[
                  layout.row,
                  gutters.columnGap_5,
                  gutters.marginHorizontal_16,
                ]}>
                <Text
                  numberOfLines={1}
                  ellipsizeMode={'tail'}
                  style={[fonts.size_16, fonts.textDark, fonts.bold]}>
                  {!Number.isNaN(totalLoanAmount) ? 0 : totalLoanAmount}
                </Text>
                <Text style={[fonts.size_16, fonts.textDark, fonts.bold]}>
                  {CURRENCY.EGP}
                </Text>
              </View>
            </View>
            <View
              style={[
                layout.row,
                gutters.columnGap_60,
                gutters.marginVertical_10,
              ]}>
              <View
                style={[
                  layout.row,
                  gutters.columnGap_5,
                  gutters.marginHorizontal_20,
                ]}>
                <Text
                  style={[fonts.size_14, fonts.textLeft, { color: '#565656' }]}>
                  {t('SimulatorScreen.Indicative_Interest_Rate')}
                </Text>
                <InfoIcon
                  fill={colors.primaryLimeDark}
                  onPress={() => infoModalRef?.current?.present()}
                />
              </View>
              <View style={[layout.row, { flex: 1 }]}>
                <Text
                  style={[
                    fonts.size_16,
                    fonts.textDark,
                    fonts.bold,
                    { flex: 1 },
                  ]}>
                  {extractFactor('TI') ?? 55}
                </Text>
                <Text
                  style={[
                    fonts.size_16,
                    fonts.textDark,
                    fonts.bold,
                    { flex: 1 },
                  ]}>
                  %
                </Text>
              </View>
            </View>

            <View
              style={[
                gutters.rowGap_18,
                gutters.marginLeft_16,
                layout.row,
                { marginTop: 15 },
              ]}>
              <View>
                <Text style={[fonts.size_16, fonts.textLeft, fonts.dark]}>
                  {t('SimulatorScreen.Monthly_Rate')}
                </Text>
                <View style={{ flexDirection: 'row', columnGap: 5 }}>
                  <Text
                    style={[
                      fonts.dark,
                      fonts.size_40,
                      fonts.bold,
                      fonts.textLeft,
                    ]}>
                    {`${formatNumberWith3Decimals(monthlyRate)}`}
                  </Text>
                  <Text
                    style={[fonts.bold, fonts.dark, { alignSelf: 'flex-end' }]}>
                    {CURRENCY.EGP}
                  </Text>
                </View>
              </View>
              <ImageVariant
                source={require('@/__mocks__/images/calculator/calculatorIllustration.png')}
                resizeMode={'contain'}
                style={[{ width: moderateScale(100) }]}
              />
            </View>
            <BaseButton
              onPress={backToHome}
              label={t('SimulatorScreen.Apply_BTN')}
              style={[
                gutters.marginTop_24,
                gutters.marginBottom_16,
                gutters.marginHorizontal_16,
                backgrounds.primary,
              ]}
              width={moderateScale(320)}
              height={moderateScale(48)}
              labelStyle={[{ color: '#C3D72D' }]}
            />
            <Text
              style={[
                fonts.size_14,
                fonts.textUnderLine,
                fonts.primary,
                fonts.bold,
                gutters.marginHorizontal_16,
              ]}
              onPress={() => TotalAmountModalRef?.current?.present()}>
              {t('SimulatorScreen.description')}
            </Text>
          </View>
        </View>
      </ScrollView>
      <BottomSheetContainer
        name={Modals.INFORMATION_MODAL}
        ref={infoModalRef}
        handleComponent={() => <View />}
        enableDismissOnClose
        onDismiss={() => {}}
        snapPoints={['35%']}>
        <CombinedHeaderLayout
          actionText={t('SimulatorScreen.Indicative_Interest_Rate')}
          isLoading={false}
          handleClose={closeBottomSheet}>
          <View style={gutters.margin_16}>
            <BaseText style={[fonts.size_16]} textAlign={'left'}>
              This is an indicative reducing balance interest rate and it is not
              confirmed that this is the rate that will be applied to your loan.
              Interest rates are determined at the time of loan booking
              depending on customer profile.
            </BaseText>
          </View>
        </CombinedHeaderLayout>
      </BottomSheetContainer>
      <BottomSheetContainer
        name={Modals.INFORMATION_MODAL}
        ref={TotalAmountModalRef}
        handleComponent={() => <View />}
        enableDismissOnClose
        snapPoints={['40%']}>
        <CombinedHeaderLayout
          actionText={t('SimulatorScreen.Total_Amount')}
          isLoading={false}
          handleClose={closeTotalAmountBottomSheet}>
          <View>
            <Text
              numberOfLines={2}
              style={[
                fonts.size_15,
                gutters.marginVertical_10,
                { color: '#565656' },
              ]}>
              This is the amount adjusted to cover both your desired disbursed
              amount and the{' '}
              <Text style={[fonts.size_15, fonts.bold]}>2.5%</Text>
              <Text style={[fonts.size_15]}> admin fee.</Text>
            </Text>

            <BaseText style={[fonts.size_15]} textAlign={'justify'}>
              For example, if you need EGP 10,000 disbursed to you, your total
              loan amount is adjusted to approximately EGP 10,256.41. After the
              2.5% fee (EGP 256.41) is deducted, you will receive a disbursed
              amount of EGP 10,000.
            </BaseText>
          </View>
        </CombinedHeaderLayout>
      </BottomSheetContainer>
    </SafeScreen>
  );
};
const styles = StyleSheet.create({
  container: {
    margin: 10,
    backgroundColor: '#fff',
    shadowColor: '#003A3F',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 32,
    elevation: 5,
  },
  background: {
    height: '100%',
    width: '100%',
  },
});
export default NativeLoanSimulator;
