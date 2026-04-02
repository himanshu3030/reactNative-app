import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import data from './data.json';
import '@/global.css'
import { Card } from '@/components/Card';


export default function HomeScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-white p-4">
      <Stack.Screen options={{ title: "WayGood", headerShadowVisible: false, headerTitleStyle: { fontWeight: 'bold'} }} />
      <Text className="text-2xl font-bold mb-6 text-slate-800">Study Abroad Programs</Text>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          // <TouchableOpacity
          //   className="mb-4 p-4 rounded-xl bg-slate-50 border border-slate-200 shadow-sm active:opacity-70"
          //   onPress={() => router.push({ pathname: "/details", params: item })}
          // >
          //   <View className="justify-between items-start">
          //     <View className="flex-1">
          //       <Text className="text-lg font-semibold text-slate-900">{item.university}</Text>
          //       <Text className="text-blue-600 font-medium mb-2">{item.country}</Text>
          //     </View>
          //   </View>
          //   <Text numberOfLines={1} className="text-slate-500 text-sm leading-5">
          //     {item.description}
          //   </Text>
          // </TouchableOpacity>
          <Card
          item={item}
          onPress={()=> router.push({ pathname: "/details", params: item})}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}