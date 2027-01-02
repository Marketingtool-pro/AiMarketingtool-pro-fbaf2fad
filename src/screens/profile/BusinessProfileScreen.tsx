import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { importPage } from '../../services/pageImport';
import { useAuthStore } from '../../store/authStore';
import { BusinessProfile, MAX_FIELD_LENGTH, businessFrom } from '../../utils/businessProfile';
import { factsToolFor } from '../../utils/firstAd';
import { Colors, Spacing, BorderRadius, HEADER_TOP_PADDING } from '../../constants/theme';

type TextField = Exclude<keyof BusinessProfile, 'enabled' | 'link'>;

const FIELDS: { key: TextField; label: string; placeholder: string; lines: number }[] = [
  { key: 'name', label: 'Business or product name', placeholder: 'e.g. Willow Candles', lines: 1 },
  { key: 'sells', label: 'What you sell', placeholder: 'e.g. Handmade soy candles, $24, six scents', lines: 3 },
  { key: 'customers', label: 'Who buys it', placeholder: 'e.g. Women 25-45 looking for gifts', lines: 2 },
  { key: 'offer', label: 'Offer and facts to mention', placeholder: 'e.g. Free delivery over $50, 30-day returns, made in Austin', lines: 3 },
];

const BusinessProfileScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const makeWith = useRoute<RouteProp<RootStackParamList, 'BusinessProfile'>>().params?.makeWith;
  const { user, savePrefs } = useAuthStore();
  const [form, setForm] = useState<BusinessProfile>(() => businessFrom(user?.prefs));
  const [reading, setReading] = useState(false);

  const set = (change: Partial<BusinessProfile>) => setForm((f) => ({ ...f, ...change }));

  const readLink = async () => {
    setReading(true);
    try {
      const page = await importPage(form.link);
      const sells = [page.about, page.price && `Price: ${page.price}`].filter(Boolean).join('\n');
      setForm((f) => ({ ...f, name: page.name || f.name, sells: sells.slice(0, MAX_FIELD_LENGTH) || f.sells }));
    } catch (e: any) {
      Alert.alert('Could not read the page', e?.message || 'You can type the details instead.');
    } finally {
      setReading(false);
    }
  };

  const save = async () => {
    if (!user) return;
    if (!form.name.trim() && !form.sells.trim()) {
      Alert.alert('Add a name or what you sell', 'The tools need at least one of them.');
      return;
    }
    try {
      await savePrefs({ business: form });
      const ready = makeWith ? factsToolFor(makeWith, form) : null;
      if (ready) navigation.replace('ToolDetail', ready);
      else navigation.goBack();
    } catch {
      Alert.alert('Could not save', 'Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back} accessibilityLabel="Back">
          <Feather name="arrow-left" size={24} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.title}>My Business</Text>
        <View style={styles.back} />
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.intro}>Fill this in once. Every tool uses it, so results fit your business.</Text>

          <Text style={styles.label}>Website or product link</Text>
          <View style={styles.linkRow}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              value={form.link}
              onChangeText={(link) => set({ link })}
              placeholder="shop.com/product"
              placeholderTextColor={Colors.textTertiary}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="url"
            />
            <TouchableOpacity style={styles.read} onPress={readLink} disabled={reading || !form.link.trim()}>
              {reading ? <ActivityIndicator color={Colors.white} /> : <Text style={styles.readText}>Fill in</Text>}
            </TouchableOpacity>
          </View>
          <Text style={styles.hint}>Optional. Check what it filled in before you save.</Text>

          {FIELDS.map((f) => (
            <View key={f.key}>
              <Text style={styles.label}>{f.label}</Text>
              <TextInput
                style={[styles.input, f.lines > 1 && { minHeight: 28 * f.lines + 20, textAlignVertical: 'top' }]}
                value={form[f.key]}
                onChangeText={(text) => set({ [f.key]: text })}
                maxLength={MAX_FIELD_LENGTH}
                placeholder={f.placeholder}
                placeholderTextColor={Colors.textTertiary}
                multiline={f.lines > 1}
              />
            </View>
          ))}

          <View style={styles.switchRow}>
            <Text style={styles.switchText}>Use this in every tool</Text>
            <Switch
              value={form.enabled}
              onValueChange={(enabled) => set({ enabled })}
              trackColor={{ true: Colors.secondary, false: Colors.textMuted }}
            />
          </View>
          <Text style={styles.hint}>Saved in your account. Tools use it when you run them.</Text>

          <TouchableOpacity style={styles.save} onPress={save}>
            <Text style={styles.saveText}>{makeWith ? 'Save and continue' : 'Save'}</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: HEADER_TOP_PADDING,
    paddingBottom: Spacing.md,
    paddingHorizontal: Spacing.lg,
  },
  back: { width: 44, height: 44, justifyContent: 'center' },
  title: { fontSize: 18, fontWeight: '600', color: Colors.white },
  content: { padding: Spacing.lg, paddingBottom: 60 },
  intro: { fontSize: 15, lineHeight: 22, color: Colors.textSecondary, marginBottom: Spacing.sm },
  label: { fontSize: 14, fontWeight: '600', color: Colors.white, marginTop: Spacing.md, marginBottom: 8 },
  input: {
    backgroundColor: Colors.surfaceLight,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.sm,
    padding: 12,
    fontSize: 15,
    color: Colors.white,
  },
  linkRow: { flexDirection: 'row', gap: 10 },
  read: { backgroundColor: Colors.secondary, borderRadius: BorderRadius.sm, paddingHorizontal: 18, justifyContent: 'center' },
  readText: { color: Colors.white, fontWeight: '600' },
  hint: { fontSize: 12, color: Colors.textTertiary, marginTop: 6 },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: Spacing.lg },
  switchText: { fontSize: 15, color: Colors.white },
  save: { backgroundColor: Colors.secondary, borderRadius: BorderRadius.sm, padding: 16, alignItems: 'center', marginTop: Spacing.lg },
  saveText: { color: Colors.white, fontSize: 16, fontWeight: '600' },
});

export default BusinessProfileScreen;
