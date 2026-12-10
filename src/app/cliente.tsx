import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/themed-text';

export default function
ClienteScreen() {
    const { name, nextSession } = 
useLocalSearchParams();

 return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
        <ThemedText type="title">{name}
    </ThemedText>
          <ThemedText>Próxima sessão:
            {nextSession}
          </ThemedText>
    </View>
 );
}


