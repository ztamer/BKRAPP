import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { SafeScreen } from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { useTheme } from '@/theme';
import { ScrollView } from 'react-native-gesture-handler';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDocumentsSelector } from '@/store/localStore/userIdentityStore/selectors';
import {
  fetchDocumentsAction,
  getDocumentByIdAction,
} from '@/store/localStore/userIdentityStore/action';
import { BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import { EyeIcon } from '@/components/atoms/Icons';
import { useTranslation } from 'react-i18next';

const UploadedDocuments =
  ({}: UserProfileScreenProps<Pages.UPLOADED_DOCUMENTS>) => {
    const { layout, gutters, images, common } = useTheme();
    const { t } = useTranslation('profile');
    const dispatch = useDispatch();
    const storedUserFiles = useSelector(getUserDocumentsSelector);
    const [files, setFiles] = useState<any>([]);

    useEffect(() => {
      if (!storedUserFiles.length) {
        dispatch(fetchDocumentsAction());
      } else {
        setFiles(storedUserFiles);
      }
    }, [storedUserFiles, dispatch, files]);

    const handleDocumentPress = (document: any) => {
      dispatch(getDocumentByIdAction(document.id));
    };

    return (
      <SafeScreen title={t('uploaded_documents')} displayBackIcon>
        <ScrollView style={[layout.flex_1]}>
          {files && files.length ? (
            <View style={[gutters.marginBottom_80]}>
              {files.map((document: any, index: number) => (
                <>
                  <TouchableOpacity
                    key={index}
                    onPress={() => handleDocumentPress(document)}
                    style={[
                      layout.row,
                      layout.justifyBetween,
                      gutters.paddingVertical_16,
                      { height: moderateScale(65) },
                    ]}>
                    <BaseText
                      variant={TextVariant.L}
                      weight={TextWeight.Bold}
                      textAlign={'left'}>
                      {document.originalFileName}
                    </BaseText>
                    <EyeIcon style={gutters.marginHorizontal_20} />
                  </TouchableOpacity>
                  <View
                    key={index}
                    style={[gutters.paddingVertical_10, common.divider]}
                  />
                </>
              ))}
            </View>
          ) : (
            <View style={layout.colVCenter}>
              <ImageVariant
                source={images.defaultImage}
                resizeMode={'contain'}
                style={[layout.itemsCenter, gutters.marginBottom_18]}
              />
              <BaseText
                variant={TextVariant.L}
                textAlign={'center'}
                weight={TextWeight.Bold}>
                No Uploaded Files
              </BaseText>
            </View>
          )}
        </ScrollView>
      </SafeScreen>
    );
  };

export default UploadedDocuments;
