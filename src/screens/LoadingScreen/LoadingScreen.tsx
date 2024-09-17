import { View } from 'react-native';
import { useTheme } from '@/theme';

const LoadingScreen = () => {
  const { layout } = useTheme();

  return <View style={[layout.flex_1, layout.center]} />;
};

export default LoadingScreen;
