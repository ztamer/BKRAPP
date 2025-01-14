import { View } from 'react-native';
import React from 'react';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import LoggedInFeedBack from './LoggedInFeedBack';
import GuestModeFeedBack from './GuestModeFeedBack';

const Feedback = () => {
  const { isUserAuthenticated } = useCurrentUser();

  return (
    <View
      style={{
        width: '100%',
        paddingHorizontal: 20,
      }}>
      {isUserAuthenticated ? <LoggedInFeedBack /> : <GuestModeFeedBack />}
    </View>
  );
};

export default Feedback;
