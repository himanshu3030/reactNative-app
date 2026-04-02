import { View, Text, ScrollView } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import '@/global.css'

export default function DetailsScreen() {
    const params = useLocalSearchParams();

    return (
        <ScrollView className="flex-1 bg-white">
            <Stack.Screen options={{ title: "University Detailes", headerShadowVisible: false }} />
            {/* <Stack.Screen options={{ title: params.university as string }} /> */}

            <View className="p-6">
                <View className="mb-8">
                    <Text className="text-xs font-bold text-blue-600 uppercase  mb-1">University</Text>
                    <Text className="text-3xl font-bold text-slate-900">{params.university}</Text>
                </View>

                <View className="mb-8 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <Text className="text-xs font-bold text-slate-400 uppercase  mb-1">Location</Text>
                    <Text className="text-lg text-slate-700 font-medium">{params.country}</Text>
                </View>

                <View>
                    <Text className="text-xs font-bold text-slate-400 uppercase mb-2">About the Program</Text>
                    <Text className="text-base text-slate-600 leading-7">
                        {params.description}
                    </Text>
                </View>
            </View>
        </ScrollView>
    );
}