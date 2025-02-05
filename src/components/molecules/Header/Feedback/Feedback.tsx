import React from 'react';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import LoggedInFeedBack from './LoggedInFeedBack';
import GuestModeFeedBack from './GuestModeFeedBack';

const Feedback = () => {
  const { isUserAuthenticated } = useCurrentUser();

  return isUserAuthenticated ? <LoggedInFeedBack /> : <GuestModeFeedBack />;
};

export default Feedback;
