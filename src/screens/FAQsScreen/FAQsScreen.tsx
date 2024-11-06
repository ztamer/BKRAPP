import React, { FC, useEffect, useState } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import { BaseText } from '@/components/atoms';
import { ExpandableView } from '@/components/molecules';
import { SafeScreen } from '@/components/template';
import { useDispatch, useSelector } from 'react-redux';
import { getFAQsList } from '@/store/localStore/userIdentityStore/selectors';
import { getFAQsAction } from '@/store/localStore/userIdentityStore/action';
import { Languages } from '@/enums/Languages';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { FAQDto } from '@/types/schemas/faq';
import { useTheme } from '@/theme';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import i18next from 'i18next/index';
import { useTranslation } from 'react-i18next';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

type Topic = {
  id?: string;
  ar: string;
  en: string;
};

const FAQsScreen: FC<UserProfileScreenProps<Pages.FAQ_SCREEN>> = () => {
  const { layout, gutters, borders, backgrounds } = useTheme();
  const dispatch = useDispatch();
  const storedFAQs: FAQDto[] | null = useSelector(getFAQsList);
  const [faqTopicsList, setFaqTopicsList] = useState<Topic[]>([]);
  const [faqList, setFaqList] = useState<FAQDto[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [displayedFaqs, setDisplayedFaqs] = useState<FAQDto[]>([]);
  const { t } = useTranslation(['common']);
  const { isRTL } = useLanguageOrientation();

  useEffect(() => {
    if (!storedFAQs) {
      dispatch(getFAQsAction());
    } else {
      setFaqList(storedFAQs);
    }
  }, [storedFAQs]);

  useEffect(() => {
    if (faqList.length > 0) {
      const topics: Topic[] = Array.from(
        new Set(faqList.map(faq => faq.topic)),
      );
      topics.unshift({ id: 'all', ar: 'الكل', en: 'All' }); // Add 'All' to the beginning of the topics list
      setFaqTopicsList(topics);
      setSelectedTopic(topics[0]);
    }
  }, [faqList]);

  useEffect(() => {
    if (selectedTopic && faqList.length > 0) {
      if (selectedTopic.id === 'all') {
        setDisplayedFaqs(faqList);
      } else {
        const filteredFaqs = faqList.filter(
          faq => faq.topic.en === selectedTopic.en,
        );
        setDisplayedFaqs(filteredFaqs);
      }
    }
  }, [selectedTopic, faqList]);

  const handleTopicPress = (topic: Topic) => {
    setSelectedTopic(topic);
  };

  const removePTags = (html: string) => {
    return html.replace(/<\/?p>/g, ''); // Remove <p> and </p> tags
  };
  const removeDuplicates = (topics: Topic[]): Topic[] => {
    const uniqueTopics: Topic[] = [];
    const map: Map<string, boolean> = new Map();

    topics.forEach(topic => {
      const key = JSON.stringify(topic);
      if (!map.has(key)) {
        map.set(key, true);
        uniqueTopics.push(topic);
      }
    });

    return uniqueTopics;
  };
  return (
    <SafeScreen title={t('FAQ')} displayBackIcon>
      <View style={[gutters.paddingHorizontal_14]}>
        <FlatList
          horizontal
          data={removeDuplicates(faqTopicsList)}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item: topic }) => (
            <TouchableOpacity
              onPress={() => handleTopicPress(topic)}
              style={[
                layout.center,
                gutters.paddingVertical_10,
                gutters.marginHorizontal_5,
                borders.rounded_50,
                selectedTopic === topic
                  ? backgrounds.primary
                  : backgrounds.primaryLight500,
              ]}>
              <BaseText
                variant={TextVariant.M}
                weight={TextWeight.Bold}
                style={[gutters.paddingHorizontal_20]}
                color={selectedTopic === topic ? 'primaryLight' : 'primary'}>
                {i18next.language === Languages.AR ? topic.ar : topic.en}
              </BaseText>
            </TouchableOpacity>
          )}
          keyExtractor={(_, index) => `faq-topic-${index}`}
        />
      </View>

      <FlatList
        data={displayedFaqs}
        style={[layout.flex_1, gutters.paddingTop_10]}
        renderItem={({ item: faq, index }) => (
          <ExpandableView
            descriptionStyle={{
              color: '#565656',
              flexDirection: isRTL ? 'row-reverse' : 'row',
            }}
            key={index}
            title={
              i18next.language === Languages.AR
                ? faq.question.ar
                : faq.question.en
            }
            description={removePTags(
              i18next.language === Languages.AR
                ? faq.response.ar
                : faq.response.en,
            )}
            collapsedBoxHeight={60}
          />
        )}
        keyExtractor={(_, index) => `faq-${index}`}
      />
    </SafeScreen>
  );
};

export default FAQsScreen;
