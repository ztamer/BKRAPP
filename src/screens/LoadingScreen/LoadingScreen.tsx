import { View } from 'react-native';
import { useTheme } from '@/theme';

const LoadingScreen = () => {
  const { layout, backgrounds } = useTheme();

  return <View style={[layout.flex_1, layout.center, backgrounds.light]} />;
};

export default LoadingScreen;
