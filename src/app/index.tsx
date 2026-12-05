import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Alert, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AnimatedIcon } from '@/components/animated-icon';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

export default function HomeScreen() {
  const [question, setQuestion] = useState('');

  function handleAsk() {
    if (question === '') {
      Alert.alert('Wait', 'Type a question first!');
      return;
    }

    Alert.alert('Question Sent', 'You asked: ' + question);
    setQuestion('');
  }

  function handleProfile() {
    Alert.alert('Profile', 'User profile clicked!');
  }

  return (
    <LinearGradient
      colors={['#0a192f', '#1d4ed8', '#38bdf8']}
      style={styles.main}
    >
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.userButton} onPress={handleProfile}>
            <Ionicons name="person-circle-outline" size={34} color="white" />
          </TouchableOpacity>
        </View>

        <ThemedView style={styles.top}>
          <AnimatedIcon />
          <ThemedText type="title" style={styles.bigText}>
            Let's get started
          </ThemedText>
        </ThemedView>

        <ThemedText type="code" style={styles.label}>
          Type your question
        </ThemedText>

        <View style={styles.card}>
          <View style={styles.box}>
            <TextInput
              style={styles.textInput}
              value={question}
              onChangeText={setQuestion}
              placeholder="Ask something..."
              placeholderTextColor="#bae6fd"
            />
          </View>

          <TouchableOpacity style={styles.button} onPress={handleAsk}>
            <Text style={styles.buttonText}>Ask</Text>
          </TouchableOpacity>
        </View>

        {Platform.OS === 'web' && <WebBadge />}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safe: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  header: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
  },
  userButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 50,
    padding: 4,
  },
  top: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
    backgroundColor: 'transparent',
  },
  bigText: {
    textAlign: 'center',
    color: 'white',
  },
  label: {
    textTransform: 'uppercase',
    color: '#bae6fd',
    letterSpacing: 1,
  },
  card: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: 20,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    borderWidth: 1,
    borderColor: 'rgba(186, 230, 253, 0.3)',
  },
  box: {
    borderWidth: 1.5,
    borderColor: '#7dd3fc',
    borderRadius: 12,
    padding: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  textInput: {
    color: 'white',
    fontSize: 16,
  },
  button: {
    backgroundColor: '#0284c7',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
