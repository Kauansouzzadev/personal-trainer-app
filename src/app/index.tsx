import { AnimatedIcon } from '@/components/animated-icon';
import { HintRow } from '@/components/hint-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import * as Device from 'expo-device';
import { Platform, StyleSheet, View, Pressable, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useState } from 'react';
import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
''

function getDevMenuHint() {
  if (Platform.OS === 'web') {
    return <ThemedText type="small">use browser devtools</ThemedText>;
  }
  if (Device.isDevice) {
    return (
      <ThemedText type="small">
        shake device or press <ThemedText type="code">m</ThemedText> in terminal
      </ThemedText>
    );
  }
  const shortcut = Platform.OS === 'android' ? 'cmd+m (or ctrl+m)' : 'cmd+d';
  return (
    <ThemedText type="small">
      press <ThemedText type="code">{shortcut}</ThemedText>
    </ThemedText>
  );
}


const initialClients = [ { name: 'Kevin', nextSession: 'Tomorrow, 7 AM' }, { name: 'Ronnie', nextSession: 'Wednesday, 6 PM' }, { name: 'Jay', nextSession: 'Friday, 8 AM' }, ];

export default function HomeScreen() {

  const [newSession, setNewSession] = useState('');

  useEffect(() => {
    AsyncStorage.getItem('clients').then
    ((saved) => {
      if (saved) {
        setClients(JSON.parse(saved));
      }
    });
  }, []);
  const [selected, setSelected] =
  useState<{ name: string; nextSession: string } | null>(null);
  const [clients, setClients] = useState(initialClients);
  const [newName, setNewName] = useState('');

  useEffect(() => {
    AsyncStorage.getItem('clients').then
    ((saved) => {
      if (saved) {
        setClients(JSON.parse(saved));
      }
      });
  },[])

  useEffect(() => {
    AsyncStorage.setItem('clients',JSON.stringify(clients));
  }, [clients]);
  

  function addClient() {
    const name = newName.trim();
    if (name == '') return;
    setClients([...clients, { name, nextSession: 'Not scheduled yet' }]);
    setNewName('');
  }

  function saveSession() {
  const text = newSession.trim();
  if (text === '' || !selected)
return;
  const updated = clients.map((c) => 
    c.name === selected.name ? {
      ...c, nextSession: text } : c
    );
    setClients(updated);
    setSelected({ ...selected, nextSession: text });
    setNewSession('');

  }

  function deleteClient() {
    if (!selected) return;
    setClients(clients.filter((c) =>
    c.name !== selected.name));
    setSelected(null);
  }

  if (selected) {
    return (
      <ThemedView style={styles.container}>
           <SafeAreaView style= {styles.safeArea}>
              <ThemedText type="title">{selected.name}</ThemedText>
              <ThemedText>Proxima sessão: {selected.nextSession}</ThemedText>
              <TextInput
              value={newSession} onChangeText= {setNewSession}
              placeholder="New session, like Monday 7 AM"

              placeholderTextColor="gray"
              style={{ borderWidth: 1, borderColor: 'gray', borderRadius: 8, padding: 10, color: 'white', marginTop: 16, width: 280 }}
              />
              <Pressable onPress= {saveSession} style={{ backgroundColor: '#3c87f7', padding: 12, borderRadius: 8, marginTop: 12, alignSelf: 'flex-start' }}>
                <ThemedText>Save session</ThemedText>
              </Pressable>
              <Pressable onPress={() => setSelected(null)} style={{ padding: 16 }}> 
                <ThemedText>← Voltar</ThemedText>
              </Pressable>
           </SafeAreaView>

           <Pressable onPress={deleteClient}
           style={{ backgroundColor: '#d9534f', padding: 12, borderRadius: 8, marginTop: 12, alignSelf: 'flex-start'  }}>
            <ThemedText>
              Delete client
            </ThemedText>
            </Pressable>
      </ThemedView>
      );
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
          <AnimatedIcon />
          <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16 }}>
            <TextInput
              value={newName}
              onChangeText={setNewName}
              placeholder="New client name"
              placeholderTextColor="gray"
              style={{ flex: 1, borderWidth: 1, borderColor: 'gray', borderRadius: 8, padding: 10, color: 'white', marginRight: 12}}
              />
              <Pressable onPress={addClient}
              style={{ backgroundColor: '#3c87f7', padding: 12, borderRadius: 8 }}>
                <ThemedText>Add</ThemedText>
              </Pressable>
          </View>
          {clients.map((client) => (
            <Pressable
            key={client.name}
            onPress={() => setSelected(client)}
             style={{ flexDirection: 'row', alignItems: 'center', padding: 16 }} >
              <View style= {{ width: 60, height: 60, borderRadius: 30, backgroundColor: 'gray', marginRight: 16 }} />
            <View style={{ flexDirection: 'column', alignItems: 'flex-start'}}>
          <ThemedText type="subtitle" style={{ textAlign: 'left' }}>
            {client.name}</ThemedText>
          <ThemedText style={{ textAlign: 'left' }}>
            {client.nextSession}
          </ThemedText>
          </View>
          </Pressable>
            ))}

        <ThemedText type="code" style={styles.code}>
          
        </ThemedText>

        <ThemedView type="backgroundElement" style={styles.stepContainer}>
          <HintRow
            title="Try editing"
            hint={<ThemedText type="code">src/app/index.tsx</ThemedText>}
          />
          <HintRow title="Dev tools" hint={getDevMenuHint()} />
          <HintRow
            title="Fresh start"
            hint={<ThemedText type="code">npm run reset-project</ThemedText>}
          />
        </ThemedView>

        {Platform.OS === 'web' && <WebBadge />}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
});
