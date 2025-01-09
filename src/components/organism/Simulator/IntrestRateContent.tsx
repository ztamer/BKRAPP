import React, { FC } from 'react';
import { View, Text } from 'react-native';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { useTheme } from '@/theme';
import { FactorType } from '@/store/localStore/loanStore/types';
import { useSelector } from 'react-redux';
import { getCalculatorSelector } from '@/store/localStore/loanStore/selectors';
import { Spacer } from '@/components/molecules';
import { moderateScale } from '@/helpers/dim';
import { BaseText, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { CloseIcon } from '@/components/atoms/Icons';
import { useTranslation } from 'react-i18next';
import { formatCurrency, formatNumber } from '@/helpers/utils';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

export type IntrestRateContentProps = {
  handleClose: () => void;
};

const IntrestRateContent: FC<IntrestRateContentProps> = ({ handleClose }) => {
  const { layout, gutters, fonts } = useTheme();
  const { t } = useTranslation(['loan', 'process']);
  const { isRTL } = useLanguageOrientation();

  const calculatorConfigSelecor = useSelector(getCalculatorSelector);

  const factorMapper: { [key: string]: string } =
    calculatorConfigSelecor?.factors?.reduce?.((map: any, factor) => {
      if (factor.type === FactorType.UniqueValueFactor) {
        return {
          ...map,
          [factor.name]: factor?.value,
        };
      }
      return map;
    }, {});
  const data = [
    // TODO (MRM) : Change the interest rate with the new lookup value
    {
      label: t('loan:SimulatorScreen.bottom_sheet.interest_rate'),
      value:
        factorMapper?.Ir ??
        t('loan:PER_ANNUM', {
          from: isRTL ? formatNumber(30) : 30,
          to: isRTL ? formatNumber(40) : 40,
        }),
      subtext: t('loan:CUSTOMER_PROFILE'),
    },
    {
      label: t('process:LOAN_DETAILS.ADMIN_FEE'),
      value: t('loan:LOAN_PERCENTAGE_AMOUNT', {
        percentage: isRTL
          ? formatNumber(parseFloat(factorMapper?.FEES_PERCENTAGE) * 100)
          : parseFloat(factorMapper?.FEES_PERCENTAGE) * 100,
      }),
    },
    {
      label: t('loan:LATE_PAYMENT'),
      value: t('loan:LATE_INSTALLMENT', {
        installment: isRTL
          ? formatNumber(parseFloat(factorMapper?.LPFP) * 100)
          : parseFloat(factorMapper?.LPFP) * 100,
      }),
    },
    {
      label: t('loan:EARLY_STATEMENT_FEE'),
      value: factorMapper?.ESF
        ? t('loan:STANDING_PRINCIPAL', {
            percentage: isRTL
              ? formatNumber(parseInt(factorMapper?.ESF, 10))
              : parseInt(factorMapper?.ESF, 10),
          })
        : 0,
    },
    {
      label: t('loan:CLEARANCE_LETTER'),
      value: `${t('loan:EGP')} ${
        isRTL
          ? formatNumber(parseFloat(factorMapper?.CL))
          : formatCurrency(parseFloat(factorMapper?.CL), true) ??
            formatNumber(0)
      }`,
    },
    {
      label: t('loan:LIABILITY_LETTER'),
      value: `${t('loan:EGP')} ${
        isRTL
          ? formatNumber(parseFloat(factorMapper?.LL))
          : formatCurrency(parseFloat(factorMapper?.LL), true) ??
            formatNumber(0)
      }`,
    },
  ];

  return (
    <>
      <View
        style={[
          gutters.paddingHorizontal_20,
          layout.row,
          layout.justifyBetween,
          isRTL ? layout.rowReverse : null,
        ]}>
        <BaseText
          weight={TextWeight.Bold}
          textAlign={'left'}
          style={[{ fontSize: moderateScale(24) }]}>
          {t('loan:SimulatorScreen.bottom_sheet.title')}
        </BaseText>
        <View style={[{ alignSelf: 'center' }]}>
          <CloseIcon
            height={moderateScale(20)}
            width={moderateScale(20)}
            onPress={handleClose}
            style={[layout.center]}
          />
        </View>
      </View>
      <BottomSheetScrollView
        style={[
          layout.flex_1,
          {
            borderTopLeftRadius: 40,
            borderTopRightRadius: 40,
          },
        ]}>
        <View
          style={[
            layout.fullWidth,
            layout.fullHeight,
            gutters.paddingHorizontal_20,
          ]}>
          <View style={[layout.col, layout.fullHeight, gutters.marginTop_20]}>
            {data.map((item, index) => (
              <View key={index} style={[layout.flex_1]}>
                <View style={[layout.row, isRTL && layout.rowReverse]}>
                  <Text
                    style={[
                      fonts.base,
                      fonts.regular,
                      fonts.size_16,
                      { color: '#2C2C2C', width: '45%' },
                    ]}>
                    {item.label}
                  </Text>
                  <Spacer width={20} />
                  <Text
                    style={[
                      fonts.bold,
                      fonts.size_15,
                      {
                        textAlign: isRTL ? 'right' : 'left',
                        color: '#2C2C2C',
                        width: '50%',
                      },
                    ]}>
                    {item.value}
                  </Text>
                </View>
                {item.subtext && (
                  <Text
                    style={[
                      fonts.size_14,
                      gutters.marginTop_14,
                      { color: '#565656' },
                    ]}>
                    {item.subtext}
                  </Text>
                )}
                <Spacer
                  style={{
                    borderWidth:
                      data.length - 1 !== index ? moderateScale(0.5) : 0,
                    borderColor: '#DEEBED',
                    marginVertical: moderateScale(17),
                  }}
                />
              </View>
            ))}
          </View>
        </View>
      </BottomSheetScrollView>
    </>
  );
};

export default IntrestRateContent;
