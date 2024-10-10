import {
  BaseText,
  TextVariant,
  TextWeight,
} from '@/components/atoms/BaseText/BaseText';
import { FabFileIcon } from '@/components/atoms/Icons';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { APIS } from '@/config/endPoints';
import { moderateScale } from '@/helpers/dim';
import { isRTL } from '@/helpers/utils';
import { SupportingDocument } from '@/store/localStore/loanStore/types';
import { useTheme } from '@/theme';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, View } from 'react-native';

const SingleSupportingDocItem = ({
  supportingDoc,
}: {
  supportingDoc: SupportingDocument;
}) => {
  const { layout, borders } = useTheme();
  const { t } = useTranslation(['loan']);
  const [loadingLogo, setLoadingLogo] = useState(false);
  const [logoData, setLogoData] = useState<string | null>(null);

  useEffect(() => {
    if (supportingDoc?.id && !logoData) {
      const fetchLogo = async () => {
        try {
          setLoadingLogo(true);
          const endpoint: string = APIS.PUBLIC.FILE.DOWNLOAD?.url;
          const response = await fetch(`${endpoint}/${supportingDoc.id}`);

          if (response.status === 200) {
            const result: { content: string; name: string } =
              await response.json();

            setLogoData(result?.content);
          }
        } catch (error) {
          console.error('Error fetching image data:', error);
        } finally {
          setLoadingLogo(false);
        }
      };
      fetchLogo();
    }
  }, [supportingDoc?.id, logoData]);

  const Logo = () => {
    if (logoData && !loadingLogo) {
      return (
        <Image
          source={{ uri: `data:image/png;base64,${logoData}` }}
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
