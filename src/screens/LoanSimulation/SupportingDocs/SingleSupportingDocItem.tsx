import {
  BaseText,
  TextVariant,
  TextWeight,
} from '@/components/atoms/BaseText/BaseText';
import { FabFileIcon } from '@/components/atoms/Icons';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { moderateScale } from '@/helpers/dim';
import { useFetchImage } from '@/hooks/useFetchImage';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { SupportingDocument } from '@/store/localStore/loanStore/types';
import { useTheme } from '@/theme';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, View } from 'react-native';

const SingleSupportingDocItem = ({
  supportingDoc,
}: {
  supportingDoc: SupportingDocument;
}) => {
  const { layout, borders } = useTheme();
  const { t } = useTranslation(['loan']);
  const { isRTL } = useLanguageOrientation();
  const { handleFetch, imageData, loading } = useFetchImage();

  useEffect(() => {
    if (supportingDoc?.id && !imageData) {
      handleFetch(supportingDoc?.id);
    }
  }, [supportingDoc?.id, imageData]);

  const Logo = () => {
    if (imageData && !loading) {
      return (
        <Image
          source={{ uri: `data:image/png;base64,${imageData.content}` }}
          resizeMode={'contain'}
          width={moderateScale(48)}
          height={moderateScale(48)}
        />
      );
    }
    return <SkeletonCard />;
  };

  return (
    <View
      style={[
        layout.row,
        layout.justifyBetween,
        layout.rowHCenter,
        isRTL && layout.rowReverse,
      ]}>
      <BaseText variant={TextVariant.XM} weight={TextWeight.Regular}>
        {t(
          `supporting_documents.files.${supportingDoc.metaData.document_type}`,
          supportingDoc.metaData.document_type,
        )}
      </BaseText>

      {supportingDoc?.originalFileName?.toLowerCase()?.includes('pdf') ? (
        <View
          style={[
            borders.rounded_8,
            {
              width: moderateScale(48),
              height: moderateScale(48),
              overflow: 'hidden',
            },
          ]}>
          <FabFileIcon height={35} />
        </View>
      ) : (
        <View
          style={[
            borders.rounded_8,
            {
              borderRadius: 8,
              borderWidth: 1,
              borderColor: '#006A73',
              width: moderateScale(48),
              height: moderateScale(48),
              overflow: 'hidden',
            },
          ]}>
          {Logo()}
        </View>
      )}
    </View>
  );
};
export default SingleSupportingDocItem;
