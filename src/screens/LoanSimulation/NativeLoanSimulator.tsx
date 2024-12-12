/* eslint-disable @typescript-eslint/no-unsafe-argument */
import React, { useEffect, useRef, useState } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@/theme';
import { Dim, moderateScale } from '@/helpers/dim';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { BaseText, ImageVariant, TextInputField } from '@/components/atoms';
import { Modals, Pages } from '@/enums/Pages';
import { useTranslation } from 'react-i18next';
import { Slider } from '@/components/organism';
import { CURRENCY } from '@/enums/Currencies';
import { toNumber } from 'lodash';
import { AppScreenProps } from '@/types/navigation';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
  SafeScreen,
} from '@/components/template';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useDispatch, useSelector } from 'react-redux';
import { getCalculatorConfigAction } from '@/store/localStore/loanStore/action';
import { getCalculatorSelector } from '@/store/localStore/loanStore/selectors';
import { Parser } from 'expr-eval';
import { FactorType } from '@/store/localStore/loanStore/types';
import { ScrollView } from 'react-native-gesture-handler';
import IntrestRateContent from '@/components/organism/Simulator/IntrestRateContent';
import { InfoIcon } from '@/components/atoms/Icons';
import FontFamily from '@/enums/FontFamily';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

const NativeLoanSimulator = ({
  navigation,
}: AppScreenProps<Pages.NATIVE_LOAN_SIMULATION_SCREEN>) => {
  const { fonts, layout, gutters, borders, backgrounds, colors } = useTheme();
  const dispatch = useDispatch();
  const { t } = useTranslation(['loan', 'process']);
  const [resultSet, setResultSet] = useState<any>(null);
  const { isRTL } = useLanguageOrientation();
  const calculatorConfig = useSelector(getCalculatorSelector);
  const [displayedAmount, setDisplayedAmount] = useState(toNumber('100.000'));
  const [requestedAmount, setRequestedAmount] = useState<number>(
    toNumber('100.000'),
  );

  const formatAmount = (amount: number) => {
    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'EGP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });

    const value = formatter.format(amount).replace('EGP', '').trim();
    const isAValidNumber = Number.isNaN(parseFloat(value)) ? '' : value;
    return isAValidNumber;
  };

  const infoModalRef = useRef<BottomSheetModal>(null);
  const FeesModalRef = useRef<BottomSheetModal>(null);
  const TotalAmountModalRef = useRef<BottomSheetModal>(null);

  const [tenur, setTenur] = useState<number>(3);

  const [factors, setFactors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    dispatch(getCalculatorConfigAction('EDUCATION_LOAN'));
  }, []);

  const extractFactor = (
    factorName: string,
  ): { startValue: string; endValue: string } | string | undefined => {
    const factor = calculatorConfig?.factors?.find(
      factorItem => factorItem?.name === factorName,
    );

    if (!factor) {
      return undefined;
    }
    if (factor?.type === FactorType.IntervalFactor) {
      const { startValue, endValue } = factor;
      return { startValue, endValue };
    }
    if (factor?.type === FactorType.UniqueValueFactor) {
      return factor?.value;
    }
    return undefined;
  };
  const factorLT: any = extractFactor('LT');
  const minVal: any = parseInt(factorLT?.startValue, 10);
  const maxVal: any = parseInt(factorLT?.endValue, 10);

  const factorTI: any = extractFactor('TI') ?? '';

  const interestRateValue = Number.isNaN(factorTI)
    ? '0'
    : (parseFloat(factorTI) * 100).toFixed(0);

  const feesPercentage = extractFactor?.('FEES_PERCENTAGE') || 0;

  const handleUpdateAmount = (val: string) => {
    const removeCommas = val.replace(/^0+/, '').replace(/,/g, '');
    const amount = parseFloat(removeCommas);

    if (removeCommas.length >= 7) {
      return;
    }
    setDisplayedAmount(amount);
    setRequestedAmount(amount);
  };
  const backToHome = () => {
    navigation.navigate(Pages.HOME_SCREEN);
  };
  const closeBottomSheet = () => {
    if (infoModalRef.current) {
      infoModalRef.current.close();
    }
  };

  const initFactors = () => {
    try {
      const finalRequestedAmount = requestedAmount + extractFormula();

      let items: { [key: string]: string } = {};
      if (calculatorConfig?.factors?.length) {
        calculatorConfig?.factors.forEach(item => {
          let value = '0';
          if (
            item &&
            item?.type === FactorType.UniqueValueFactor &&
            item.value
          ) {
            value = item.value;
          } else if (
            item &&
            item?.type === FactorType.IntervalFactor &&
            item.startValue
          ) {
            value = item.startValue;
          }

          if (item.name === 'LA') {
            value = finalRequestedAmount.toString();
          }
          if (item.name === 'LT') {
            value = tenur?.toString();
          }
          if (
            item?.type === FactorType.UniqueValueFactor &&
            (item.name === 'FEES_PERCENTAGE' || item.name === 'TI')
          ) {
            value = item.value;
          }

          items[item.name] = value;
        });
        items = {
          ...items,
          PRINCIPAL: requestedAmount.toString(),
        };

        setFactors(items);
      }
    } catch (e) {
      console.error('🚀 ~ initFactors ~ e', e);
    }
  };

  function extractFormula(): number {
    try {
      const formulaFeesAmt = calculatorConfig?.formulas?.find((obj: any) => {
        return obj.name.trim() === 'FEES_AMT';
      });

      const value = calculatorConfig?.factors?.find((factor: any) => {
        return factor?.name === 'FEES_PERCENTAGE';
      });

      const items = {
        PRINCIPAL: requestedAmount.toString(),
        FEES_PERCENTAGE:
          value?.type === FactorType.UniqueValueFactor && value?.value
            ? value?.value.toString()
            : '0',
      };

      const result = formulaFeesAmt
        ? calculateFormula([formulaFeesAmt], ['FEES_AMT'], items)
        : [];
      return result?.['FEES_AMT'];
    } catch (e) {
      return 0;
    }
  }

  const getSimulatorResult = () => {
    try {
      const formulaNames =
        calculatorConfig?.formulas?.map?.(obj => {
          return obj.name.trim();
        }) ?? [];

      const initialResultSet = calculateFormula(
        calculatorConfig?.formulas || [],
        formulaNames,
        factors,
      );

      setResultSet((prev: any) => ({ ...prev, ...initialResultSet }));
    } catch (e) {
      console.error('🚀 ~ getSimulatorResult ~ e', e);
    }
  };

  useEffect(() => {
    if (!Number.isNaN(minVal)) {
      setTenur(minVal);
    }
  }, [minVal]);

  useEffect(() => {
    if (calculatorConfig) extractFormula();
  }, [calculatorConfig]);

  useEffect(() => {
    if (calculatorConfig) initFactors();
  }, [requestedAmount, tenur, calculatorConfig]);

  useEffect(() => {
    if (factors) getSimulatorResult();
  }, [requestedAmount, factors]);

  const calculateFormula = (
    formulasList: any,
    formulaNames: string[],
    initialFactors: any,
  ) => {
    let initialResultSet: any = null;
    formulasList.forEach((itemFormula: any) => {
      const element = Parser.parse(itemFormula?.value).variables();
      if (
        !element.every(factor => Object.keys(initialFactors).includes(factor))
      ) {
        const commonElements = formulasList.filter((item: any) =>
          element.includes(item.name.trim()),
        );
        const result = calculateFormula(
          commonElements,
          formulaNames,
          initialFactors,
        );

        initialResultSet = { ...initialResultSet, ...result };
        // eslint-disable-next-line no-param-reassign
        initialFactors = { ...initialFactors, ...result };
      } else {
        const item: any = {};

        item[itemFormula.name.trim()] = Math.abs(
          Number(Parser?.evaluate(itemFormula?.value, initialFactors)),
        );
        // eslint-disable-next-line no-param-reassign
        initialFactors = { ...initialFactors, ...item };

        initialResultSet = { ...initialResultSet, ...item };
      }
    });

    return initialResultSet;
  };

  return (
    <SafeScreen
      title={Pages.CALCULATOR}
      displayLogo
      style={{ backgroundColor: '#F9FBEA' }}>
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <View
          style={[
            gutters.paddingHorizontal_20,
            { marginBottom: moderateScale(100) },
          ]}>
          <View style={gutters.rowGap_24}>
            <View>
              <Text
                style={[
                  fonts.size_16,
                  fonts.textLeft,
                  fonts.regular,
                  gutters.marginVertical_5,
                  isRTL && fonts.textRight,
                  { color: '#565656' },
                ]}>
                {t('SimulatorScreen.Loan_Amount')}
              </Text>
              <TextInputField
                customStyle={{
                  textContainer: {
                    backgroundColor: '#F9FBEA',
                    borderBottomWidth: 1,
                    borderColor: '#B0D1D4',
                    borderTopWidth: 0,
                    borderLeftWidth: 0,
                    borderRightWidth: 0,
                    marginLeft: 0,
                    marginHorizontal: 0,
                    paddingHorizontal: 0,
                  },
                  container: {
                    backgroundColor: '#F9FBEA',
                    padding: 0,
                  },
                  text: {
                    fontSize: 32,
                    padding: 0,
                    lineHeight: 40,
                    color: '#2C2C2C',
                    fontFamily: FontFamily.primaryBold,
                  },
                }}
                rightAccessory={() =>
                  !isRTL && (
                    <Text
                      style={[
                        {
                          color: '#2C2C2C',
                          fontFamily: FontFamily.primaryExtraBold,
                          fontSize: 16,
                          marginTop: 15,
                        },
                        gutters.marginHorizontal_5,
                      ]}>{`${CURRENCY.EGP}`}</Text>
                  )
                }
                leftAccessory={() =>
                  isRTL && (
                    <Text
                      style={[
                        {
                          color: '#2C2C2C',
                          fontFamily: FontFamily.primaryExtraBold,
                          fontSize: 16,
                          marginTop: 15,
                        },
                        gutters.marginHorizontal_5,
                      ]}>{`${CURRENCY.EGP}`}</Text>
                  )
                }
                keyboardType={'numeric'}
                onChangeText={handleUpdateAmount}
                placeholder={''}
                value={formatAmount(displayedAmount)}
              />
            </View>
            <View>
              <Text
                style={[
                  fonts.dark,
                  fonts.size_16,
                  fonts.regular,
                  fonts.textLeft,
                  isRTL && fonts.textRight,
                  { color: '#565656' },
                ]}>
                {t('loan:SimulatorScreen.Tenure_Label')}
              </Text>
              <Slider
                initialValue={Number.isNaN(tenur) ? 0 : tenur}
                max={!Number.isNaN(maxVal) ? maxVal : 0}
                min={!Number.isNaN(minVal) ? minVal : 0}
                label={t('process:LOAN_DETAILS.MONTHS')}
                width={Dim.getFullWidth() - 40}
                displayInterval
                labelStyle={{ color: '#2C2C2C' }}
                onChange={newVal => setTenur(newVal.value)}
              />
            </View>
          </View>

          <View style={[{ flex: 1, maxWidth: moderateScale(345) }]}>
            <View
              style={[
                backgrounds.light,
                gutters.marginTop_24,
                gutters.paddingBottom_16,
                borders.rounded_20,
              ]}>
              {/* Requested Amount section */}
              <View
                style={[
                  layout.row,
                  gutters.marginVertical_5,
                  { marginTop: 20 },
                  isRTL && layout.rowReverse,
                ]}>
                <View
                  style={[
                    layout.row,
                    gutters.marginHorizontal_16,
                    !isRTL && { flex: 1 },
                  ]}>
                  <Text
                    style={[
                      fonts.size_16,
                      fonts.textLeft,
                      fonts.regular,
                      { color: '#565656' },
                      !isRTL && { flex: 1 },
                    ]}>
                    {t('loan:loan_details.requested_loan_amount')}
                  </Text>
                </View>
                <View
                  style={[
                    layout.row,
                    gutters.columnGap_5,
                    gutters.marginHorizontal_16,
                    isRTL && { flex: 1 },
                  ]}>
                  <Text
                    numberOfLines={1}
                    ellipsizeMode={'tail'}
                    style={[fonts.size_16, fonts.textDark, fonts.bold]}>
                    {displayedAmount
                      ? formatAmount(
                          Number(Math.round(displayedAmount ?? 0).toFixed(2)),
                        )
                      : 0}
                  </Text>
                  <Text style={[fonts.size_16, fonts.textDark, fonts.bold]}>
                    {CURRENCY.EGP}
                  </Text>
                </View>
              </View>

              <View
                style={[
                  layout.row,
                  layout.justifyBetween,
                  { flex: 1 },
                  isRTL && layout.rowReverse,
                ]}>
                <View
                  style={[
                    layout.row,
                    gutters.marginHorizontal_16,
                    !isRTL && { flex: 1 },
                  ]}>
                  <Text
                    style={[
                      fonts.size_16,
                      fonts.textLeft,
                      fonts.regular,
                      { color: '#565656' },
                      !isRTL && { flex: 1 },
                    ]}>
                    {t('loan:loan_details.admin_fee', {
                      percentage: Number(feesPercentage) * 100,
                    })}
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
                    {formatAmount(
                      Number(
                        Math.round(
                          toNumber(resultSet?.['FEES_AMT']) || 0,
                        )?.toFixed(2),
                      ),
                    )}
                  </Text>
                  <Text style={[fonts.size_16, fonts.textDark, fonts.bold]}>
                    {CURRENCY.EGP}
                  </Text>
                </View>
              </View>

              <View
                style={[
                  layout.row,
                  gutters.marginVertical_5,
                  isRTL && layout.rowReverse,
                ]}>
                <View
                  style={[
                    layout.row,
                    gutters.columnGap_10,
                    gutters.marginHorizontal_16,
                    isRTL && { flex: 1 },
                    isRTL && layout.rowReverse,
                  ]}>
                  <Text
                    style={[
                      fonts.size_16,
                      fonts.textLeft,
                      fonts.regular,
                      { color: '#565656' },
                    ]}>
                    {t('SimulatorScreen.Total_Amount')}
                  </Text>
                  <InfoIcon
                    onPress={() => TotalAmountModalRef?.current?.present()}
                    style={{ alignSelf: 'center' }}
                    color={colors.primary}
                    height={15}
                    width={15}
                  />
                </View>

                <View
                  style={[
                    layout.row,
                    gutters.columnGap_5,
                    gutters.marginHorizontal_16,
                    { flex: 1 },
                  ]}>
                  <Text
                    numberOfLines={1}
                    ellipsizeMode={'tail'}
                    style={[
                      fonts.size_16,
                      { color: '#2C2C2C' },
                      !isRTL && { marginLeft: 'auto' },
                      fonts.bold,
                    ]}>
                    {Number.isNaN(
                      requestedAmount + (Number(resultSet?.['FEES_AMT']) || 0),
                    )
                      ? 0
                      : formatAmount(
                          Math.round(
                            toNumber(
                              requestedAmount + Number(resultSet?.['FEES_AMT']),
                            ),
                          ) ?? 0,
                        )}
                  </Text>
                  <Text style={[fonts.size_16, fonts.textDark, fonts.bold]}>
                    {CURRENCY.EGP}
                  </Text>
                </View>
              </View>
              <View
                style={[
                  layout.row,
                  layout.justifyBetween,
                  isRTL && layout.rowReverse,
                ]}>
                <View
                  style={[
                    layout.row,
                    gutters.columnGap_5,
                    gutters.marginHorizontal_16,
                    isRTL && layout.rowReverse,
                    { flex: 1 },
                  ]}>
                  <Text
                    style={[
                      fonts.size_16,
                      fonts.textLeft,
                      fonts.regular,
                      { color: '#565656' },
                    ]}>
                    {t('SimulatorScreen.Indicative_Interest_Rate')}
                  </Text>
                  <InfoIcon
                    onPress={() => infoModalRef?.current?.present()}
                    style={{ alignSelf: 'center' }}
                    height={15}
                    color={colors.primary}
                    width={15}
                  />
                </View>
                <View
                  style={[
                    layout.row,
                    !isRTL && gutters.marginRight_16,
                    isRTL && gutters.marginLeft_16,
                  ]}>
                  <Text style={[fonts.size_16, fonts.textDark, fonts.bold]}>
                    {Number.isNaN(interestRateValue) ? 0 : interestRateValue}%
                  </Text>
                </View>
              </View>

              <View
                style={[
                  gutters.rowGap_18,
                  gutters.marginLeft_16,
                  layout.row,
                  { marginTop: 30 },
                  isRTL && layout.rowReverse,
                ]}>
                <View>
                  <Text
                    style={[
                      fonts.size_16,
                      fonts.textLeft,
                      fonts.dark,
                      fonts.regular,
                      { color: '#565656' },
                    ]}>
                    {t('SimulatorScreen.Monthly_Rate')}
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      columnGap: 5,
                      alignItems: 'center',
                    }}>
                    <Text
                      style={[
                        fonts.dark,
                        fonts.size_40,
                        fonts.bold,
                        fonts.textLeft,
                      ]}>
                      {formatAmount(
                        Math.round(
                          Number.isNaN(
                            toNumber(resultSet?.['Education Simulator']),
                          )
                            ? 0
                            : toNumber(resultSet?.['Education Simulator']),
                        ),
                      )}
                    </Text>
                    <Text
                      style={[
                        fonts.bold,
                        fonts.dark,
                        { alignSelf: 'flex-end', marginBottom: 7 },
                      ]}>
                      {CURRENCY.EGP}
                    </Text>
                  </View>
                </View>
                <ImageVariant
                  source={require('@/__mocks__/images/calculator/calculatorIllustration.png')}
                  resizeMode={'contain'}
                  style={[
                    {
                      width: moderateScale(110),
                      position: 'absolute',
                      right: isRTL ? -20 : 0,
                    },
                  ]}
                />
              </View>

              <BaseButton
                onPress={backToHome}
                label={t('loan:SimulatorScreen.Apply_BTN')}
                style={[
                  gutters.marginTop_24,
                  gutters.marginBottom_16,
                  gutters.marginHorizontal_16,
                  backgrounds.primary,
                  layout.center,
                  {
                    shadowColor: '#006A73',
                    shadowOffset: {
                      width: 15,
                      height: 4,
                    },
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 15,
                  },
                ]}
                width={moderateScale(305)}
                height={moderateScale(48)}
                labelStyle={[{ color: '#C3D72D', fontSize: 17 }]}
              />
              <View
                style={[
                  layout.row,
                  gutters.marginHorizontal_16,
                  gutters.columnGap_5,
                  isRTL && layout.rowReverse,
                ]}>
                <Text
                  style={[
                    fonts.size_16,
                    fonts.textUnderLine,
                    fonts.primary,
                    fonts.bold,
                  ]}
                  onPress={() => FeesModalRef?.current?.present()}>
                  {t('SimulatorScreen.description')}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
      <BottomSheetContainer
        name={Modals.INFORMATION_MODAL}
        ref={infoModalRef}
        enableDismissOnClose
        indicatorStyle={{ backgroundColor: '#DEEBED' }}
        backDropColor={'black'}
        onDismiss={() => {}}
        snapPoints={['50%']}>
        <CombinedHeaderLayout
          actionText={t('SimulatorScreen.Indicative_Interest_Rate')}
          isLoading={false}
          handleClose={closeBottomSheet}>
          <View style={gutters.marginHorizontal_16}>
            <BaseText
              style={[fonts.size_16, fonts.gray500, { lineHeight: 24 }]}>
              The actual interest rate for your loan will be determined at the
              time of loan booking, depending on your profile.{'\n'}
            </BaseText>
            <BaseText
              style={[fonts.size_16, fonts.gray500, { lineHeight: 24 }]}>
              {`This rate is applied to the total loan amount, including the
              desired disbursed amount and the ${
                Number(feesPercentage) * 100
              }% admin fee.`}
            </BaseText>
          </View>
        </CombinedHeaderLayout>
      </BottomSheetContainer>
      <BottomSheetContainer
        name={Modals.INFORMATION_MODAL}
        ref={TotalAmountModalRef}
        indicatorStyle={{ backgroundColor: '#DEEBED' }}
        enableDismissOnClose
        backDropColor={'black'}
        onDismiss={() => {}}
        snapPoints={['50%']}>
        <CombinedHeaderLayout
          actionText={t('loan:SimulatorScreen.Total_Amount')}
          isLoading={false}
          handleClose={() => TotalAmountModalRef?.current?.close()}>
          <View style={gutters.marginHorizontal_16}>
            <BaseText
              style={[fonts.size_16, fonts.gray500, { lineHeight: 24 }]}>
              {t('process:LOAN_DETAILS.AMOUNT_ADJUSTED')}
              <Text style={[fonts.bold, { color: 'black' }]}>
                {Number(feesPercentage) * 100}%
              </Text>
              {t('process:LOAN_DETAILS.ADMIN_FEE')}
              {'\n'}
            </BaseText>
            <BaseText
              style={[fonts.size_16, fonts.gray500, { lineHeight: 24 }]}>
              {t('process:LOAN_DETAILS.LOAN_EXAMPLE')}
            </BaseText>
          </View>
        </CombinedHeaderLayout>
      </BottomSheetContainer>
      <BottomSheetContainer
        name={Modals.INFORMATION_MODAL}
        ref={FeesModalRef}
        indicatorStyle={{ backgroundColor: '#DEEBED' }}
        enableDismissOnClose
        backDropColor={'black'}
        snapPoints={['80%']}>
        <IntrestRateContent
          handleClose={() => FeesModalRef?.current?.close()}
        />
      </BottomSheetContainer>
    </SafeScreen>
  );
};
export default NativeLoanSimulator;
