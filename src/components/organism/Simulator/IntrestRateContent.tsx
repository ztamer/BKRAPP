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

export type IntrestRateContentProps = {
  handleClose: () => void;
};

const IntrestRateContent: FC<IntrestRateContentProps> = ({ handleClose }) => {
  const { layout, gutters, fonts } = useTheme();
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
      label: 'Interest rate',
      value: factorMapper?.Ir ?? '30% - 40% per annum',
      subtext:
        'Depends on the customer profile. Calculated using a reducing balance methodology where interest is applied on the outstanding principal on a monthly basis.',
    },
    {
      label: 'Admin fee',
      value: `${(factorMapper?.FEES_PERCENTAGE ?? 0) * 100}% of loan amount`,
    },
    {
      label: 'Late payment fee',
      value: `EGP ${factorMapper?.LPF ?? '0'} / late installment`,
    },
    {
      label: 'Early settlement fee',
      value: factorMapper?.ESF
        ? `${parseInt(factorMapper?.ESF, 10)}% of outstanding principal `
        : 0,
    },
    { label: 'Clearance letter', value: `EGP ${factorMapper?.CL ?? 0}` },
    { label: 'Liability letter', value: `EGP  ${factorMapper?.LL ?? 0}` },
  ];
  return (
    <>
      <View
        style={[
          gutters.paddingHorizontal_20,
          layout.row,
          layout.justifyBetween,
        ]}>
        <BaseText
          weight={TextWeight.Bold}
          textAlign={'left'}
          style={[{ fontSize: moderateScale(24) }]}>
          Fees, interest & charges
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
                <View style={[layout.row]}>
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
                        textAlign: 'left',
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
