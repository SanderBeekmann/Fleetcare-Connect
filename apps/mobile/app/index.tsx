import { View, Text } from 'react-native';

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-neutral-100">
      <Text className="text-4xl font-bold text-primary">
        FleetCare Connect
      </Text>
      <Text className="mt-4 text-neutral-500">
        B2B SaaS platform voor LEV vloot onderhoud
      </Text>
    </View>
  );
}
