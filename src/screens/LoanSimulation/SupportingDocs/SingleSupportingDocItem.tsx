import {
  BaseText,
  TextVariant,
  TextWeight,
} from '@/components/atoms/BaseText/BaseText';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { APIS } from '@/config/endPoints';
import { moderateScale } from '@/helpers/dim';
import { SupportingDocument } from '@/store/localStore/loanStore/types';
import { useTheme } from '@/theme';
import { ImageResult } from '@/types/schemas/merchant';
import { useEffect, useState } from 'react';
import { Image, View } from 'react-native';

const SingleSupportingDocItem = ({
  supportingDoc,
}: {
  supportingDoc: SupportingDocument;
}) => {
  const { layout, borders } = useTheme();

  const [loadingLogo, setLoadingLogo] = useState(false);
  const [logoData, setLogoData] = useState<ImageResult | null>(null);

  useEffect(() => {
    if (supportingDoc?.id) {
      const fetchLogo = async () => {
        try {
          setLoadingLogo(true);
          const endpoint: string = APIS.PUBLIC.FILE.DOWNLOAD?.url;
          const response = await fetch(`${endpoint}/${supportingDoc.id}`);
          if (response.status === 200) {
            const result: ImageResult = await response.json();
            setLogoData(result);
          }
        } catch (error) {
          console.error('Error fetching image data:', error);
        } finally {
          setLoadingLogo(false);
        }
      };
      fetchLogo();
    }
  }, [supportingDoc?.id]);
  const Logo = () => {
    if (logoData?.content && !loadingLogo) {
      return (
        <Image
          source={{ uri: `data:image/png;base64,${logoData.content}` }}
          resizeMode={'contain'}
        />
      );
    }
    return <SkeletonCard />;
  };
  return (
    <View style={[layout.row, layout.justifyBetween, layout.rowHCenter]}>
      <BaseText variant={TextVariant.S} weight={TextWeight.Regular}>
        {supportingDoc.metaData.document_type}
      </BaseText>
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
    </View>
  );
};
export default SingleSupportingDocItem;
