import { View, StyleSheet, KeyboardAvoidingView, Platform, Dimensions } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'expo-router';
import { theme } from '../../constants/theme';
import { FormView } from '../../components/forms/FormView';
import { ControlledInput } from '../../components/forms/ControlledInput';
import Button from '../../components/button';
import StyledText from '../../components/styledtext';
import Toast from 'react-native-toast-message';

import { useSignUpMutation } from '../../api/services/auth-api';
import { useAuthStore } from '../../lib/stores/auth-store';

const { width, height } = Dimensions.get('window');

const signUpSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type SignUpFormData = z.infer<typeof signUpSchema>;

export default function SignUpScreen() {
  const router = useRouter();
  const signUpMutation = useSignUpMutation();
  const login = useAuthStore((state) => state.login);

  const { control, handleSubmit } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema as any),
    defaultValues: { firstName: '', lastName: '', email: '', password: '' },
  });

  const onSubmit = (data: SignUpFormData) => {
    // The legacy API expects { name, email, password }
    const payload = {
      name: `${data.firstName} ${data.lastName}`,
      email: data.email,
      password: data.password,
    };
    signUpMutation.mutate(payload, {
      onSuccess: (res: any) => {
        const token = res?.session?.access_token || res?.access_token || res?.data?.session?.access_token;
        const email = res?.user?.email || data.email;
        if (token) {
          login(token, email);
          Toast.show({ type: 'success', text1: 'Account created successfully!' });
          router.replace('/(tabs)');
        } else {
          Toast.show({ type: 'success', text1: 'Signup successful', text2: 'Please sign in' });
          router.replace('/(auth)/signin');
        }
      },
      onError: (err: any) => {
        Toast.show({ type: 'error', text1: 'Signup failed', text2: err?.message || 'Try a different email' });
      }
    });
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <StyledText
            align="center"
            size={30}
            lineHeight={38}
            colors={theme.colors.black}
            family="Proxima Nova Alt Bold"
            text={'Create Account'}
          />
          <View style={{ height: 14 }} />
          <StyledText
            align="center"
            size={14}
            lineHeight={20}
            colors={theme.colors.gray}
            family="Proxima Nova Alt Regular"
            text={'Join FeedMe today!'}
          />
        </View>

        {/* Form View (Animated) */}
        <FormView spacing={16} lastItemSpacing={32} containerStyle={{ flex: 1, width: '100%' }}>
          <ControlledInput
            control={control}
            name="firstName"
            label="First Name"
            placeholder="John"
          />
          <ControlledInput
            control={control}
            name="lastName"
            label="Last Name"
            placeholder="Doe"
          />
          <ControlledInput
            control={control}
            name="email"
            label="Email Address"
            placeholder="johndoe@example.com"
          />
          <ControlledInput
            control={control}
            name="password"
            label="Password"
            password={true}
            placeholder="Create a strong password"
          />
          
          <Button
            text="Sign Up"
            action={handleSubmit(onSubmit)}
            loading={signUpMutation.isPending}
            style={styles.button}
          />

          <View style={styles.footer}>
            <StyledText
              text="Already have an account? "
              size={14}
              colors={theme.colors.gray}
            />
            <StyledText
              text="Sign In"
              size={14}
              colors={theme.colors.green}
              clicked={() => router.replace('/(auth)/signin')}
            />
          </View>
        </FormView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: height * 0.1,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  button: {
    backgroundColor: theme.colors.green,
    borderRadius: 8,
    marginTop: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
});
