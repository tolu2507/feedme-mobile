import { View, StyleSheet, ScrollView, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../constants/theme';
import StyledText from '../components/styledtext';
import { ArrowLeft, User, Mail, Phone, Camera } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Input } from '../components/input';
import Button from '../components/button';
import { useAuthStore } from '../lib/stores/auth-store';
import { useState } from 'react';
import Toast from 'react-native-toast-message';

export default function EditProfileScreen() {
  const router = useRouter();
  const email = useAuthStore((state) => state.userEmail);
  
  const [name, setName] = useState('John Doe'); // Default mock
  const [phone, setPhone] = useState('08012345678'); // Default mock

  const handleSave = () => {
    Toast.show({
      type: 'success',
      text1: 'Profile Updated',
      text2: 'Your profile details have been saved successfully.',
    });
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft color={theme.colors.black} size={24} />
          </Pressable>
          <StyledText text="Edit Profile" size={16} family="Proxima Nova Alt Bold" colors={theme.colors.black} />
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Avatar Section */}
          <View style={styles.avatarSection}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <User color={theme.colors.white} size={48} />
              </View>
              <Pressable style={styles.cameraBtn}>
                <Camera color={theme.colors.white} size={16} />
              </Pressable>
            </View>
          </View>

          <View style={{ height: 32 }} />

          {/* Form */}
          <View style={styles.formGroup}>
            <StyledText text="Full Name" size={14} family="Montserrat_600SemiBold" colors={theme.colors.black} align="left" />
            <View style={{ height: 8 }} />
            <Input
              item={{
                value: name,
                onChange: setName,
                placeholder: 'Enter your full name'
              }}
              left={<User color={theme.colors.gray} size={20} />}
            />
          </View>

          <View style={styles.formGroup}>
            <StyledText text="Email Address" size={14} family="Montserrat_600SemiBold" colors={theme.colors.black} align="left" />
            <View style={{ height: 8 }} />
            <Input
              item={{
                value: email || '',
                onChange: () => {}, // read only ideally
                placeholder: 'Enter your email'
              }}
              left={<Mail color={theme.colors.gray} size={20} />}
              editable={false}
            />
          </View>

          <View style={styles.formGroup}>
            <StyledText text="Phone Number" size={14} family="Montserrat_600SemiBold" colors={theme.colors.black} align="left" />
            <View style={{ height: 8 }} />
            <Input
              item={{
                value: phone,
                onChange: setPhone,
                placeholder: 'Enter your phone number',
                keyboardType: 'phone-pad'
              }}
              left={<Phone color={theme.colors.gray} size={20} />}
            />
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Button 
            text="Save Changes" 
            action={handleSave} 
            style={{ backgroundColor: theme.colors.green }}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.lightwhite },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  backBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: theme.colors.lightwhite,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  avatarSection: {
    alignItems: 'center',
    marginTop: 16,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: theme.colors.green,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: theme.colors.black,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.colors.white,
  },
  formGroup: {
    marginBottom: 20,
  },
  footer: {
    padding: 24,
    backgroundColor: theme.colors.white,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  }
});
