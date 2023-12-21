import { StyleSheet } from 'react-native';

import {
    Dim,
    HEADER_HEIGHT,
    moderateScale,
    TAB_BAR_HEIGHT,
} from '@/helpers/dim';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { UnionConfiguration } from '@/types/theme/config';
import { isIOS } from '@/helpers/utils';

export default function () {
    const { top, bottom } = useSafeAreaInsets();
    const CARD_HEIGHT =
        Dim.getFullHeight() -
        bottom -
        top -
        TAB_BAR_HEIGHT -
        HEADER_HEIGHT ;
    return {
        ...StyleSheet.create({
            roundBorder: {
                borderRadius: moderateScale(8),
            },
            roundTopBorder: {
                borderTopLeftRadius: 8,
                borderTopRightRadius: 8,
            },
            shadowPrimary: {
                shadowColor: '#700124',
                shadowOffset: {
                    width: 0,
                    height: 3,
                },
                shadowOpacity: 0.2,
                shadowRadius: 4.5,
                elevation: 3,
            },
            shadowSecondary: {
                shadowColor: 'rgba(0, 55, 135,0.4)',
                shadowOffset: {
                    width: 0,
                    height: 2,
                },
                shadowOpacity: 1,
                shadowRadius: 4,
                elevation: 10,
            },
            backgroundWhite: {
                backgroundColor: 'white',
            },
            border5: {
                borderRadius: moderateScale(5),
            },
            border12: {
                borderRadius: moderateScale(12),
            },
            border20: {
                borderRadius: moderateScale(20),
            },
            halfOpacity: {
                opacity: 0.5,
            },
            paginationItem: {
                width: 50,
            },
            dotStyle: {
                width: 5.5,
                height: 5.5,
                borderRadius: 11 / 2,
                marginHorizontal: 2.5,
                marginTop: 7.5,
            },
            bulletStyle: {
                width: 4,
                height: 4,
                borderRadius: 2,
                marginTop: 8,
                marginLeft: 8,
            },
            borderNone: {
                borderWidth: 0,
            },
            borderOne: {
                borderWidth: 1,
            },
            roundedInputContainer: {
                borderRadius: Dim.getDimension(8),
            },
            roundedBox20: {
                borderRadius: moderateScale(20),
            },
            roundTopBox20: {
                borderTopLeftRadius: moderateScale(20),
                borderTopRightRadius: moderateScale(20),
            },
            cardHome: {
                height: isIOS ? CARD_HEIGHT : CARD_HEIGHT - 10,
            },
            toggleContainer: {
                width: 48,
                height: 30,
                borderRadius: 15,
                padding: 2,
            },
            toggleCircle: {
                width: 25,
                height: 25,
                borderRadius: 12.5,
            },
            iconWrapper: {
                height: moderateScale(45),
                width: moderateScale(45),
            },
            iconWrapperSmall: {
                height: moderateScale(36),
                width: moderateScale(36),
            },
        }),
    };
}
