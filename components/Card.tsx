import { Text, Touchable, TouchableOpacity, View } from "react-native"
// import { View } from "react-native-reanimated/lib/typescript/Animated"

interface Program {
    id: number,
    university: string,
    country: string,
    description: string
}

interface Props {
    item: Program,
    onPress: () => void
}



export const Card = ({ item, onPress }: Props) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            className="mb-4 p-4 rounded-xl bg-slate-50 border border-slate-200 shadow-sm active:opacity-70"
        >
            <View className="flex-row justify-between items-start mb-2">
                <View className="flex-1">
                    <Text className="text-xl font-bold text-slate-900 leading-tight">
                        {item.university}
                    </Text>
                    <Text className="text-blue-600 font-semibold text-xs mt-1 uppercase tracking-wider">
                        {item.country}
                    </Text>
                </View>
            </View>

            <Text numberOfLines={2} className="text-slate-500 text-sm leading-5">
                {item.description}
            </Text>

        </TouchableOpacity>
    )
}