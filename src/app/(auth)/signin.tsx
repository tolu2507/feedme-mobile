import { View, StyleSheet, KeyboardAvoidingView, Platform, Dimensions, Pressable, Image } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'expo-router';
import { theme } from '../../constants/theme';
import { FormView } from '../../components/forms/FormView';
import { ControlledInput } from '../../components/forms/ControlledInput';
import Button from '../../components/button';
import StyledText from '../../components/styledtext';
import { useSignInMutation } from '../../api/services/auth-api';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import Toast from 'react-native-toast-message';
import { useAuthStore } from '../../lib/stores/auth-store';

// Initialize Google SDK (Add webClientId when available from Firebase/GCP)
GoogleSignin.configure({
  webClientId: '', // Configure this with your actual client ID
});

const { width, height } = Dimensions.get('window');

const signInSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

type SignInFormData = z.infer<typeof signInSchema>;

export default function SignInScreen() {
  const router = useRouter();
  const signInMutation = useSignInMutation();
  const login = useAuthStore((state) => state.login);

  const { control, handleSubmit } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema as any),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = (data: SignInFormData) => {
    signInMutation.mutate(data, {
      onSuccess: (res: any) => {
        const token = res?.session?.access_token || res?.access_token || res?.data?.session?.access_token;
        const email = res?.user?.email || data.email;
        if (token) {
          login(token, email);
          Toast.show({ type: 'success', text1: 'Welcome back!' });
          router.replace('/(tabs)');
        } else {
          Toast.show({ type: 'error', text1: 'Login failed', text2: 'No token returned' });
        }
      },
      onError: (err: any) => {
        Toast.show({ type: 'error', text1: 'Login failed', text2: err?.message || 'Check your credentials' });
      }
    });
  };

  const handleGoogleSignIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      console.log('Google User Info:', userInfo);
      // Pass token to backend here using your auth service
      Toast.show({ type: 'success', text1: 'Google Sign In successful' });
      // Temporary navigation until hooked up to auth store
      router.replace('/(tabs)');
    } catch (error: any) {
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        // user cancelled the login flow
      } else if (error.code === statusCodes.IN_PROGRESS) {
        // operation (e.g. sign in) is in progress already
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        Toast.show({ type: 'error', text1: 'Play services not available or outdated' });
      } else {
        Toast.show({ type: 'error', text1: 'Something went wrong with Google Sign In' });
      }
    }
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
            text={'Welcome to FeedMe!'}
          />
          <View style={{ height: 14 }} />
          <StyledText
            align="center"
            size={14}
            lineHeight={20}
            colors={theme.colors.gray}
            family="Proxima Nova Alt Regular"
            text={'Please enter your details to get started'}
          />
        </View>

        {/* Form View (Animated) */}
        <FormView spacing={16} lastItemSpacing={32} containerStyle={{ flex: 1, width: '100%' }}>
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
            placeholder="Enter your password"
          />
          
          <Button
            text="Continue"
            loading={signInMutation.isPending}
            action={handleSubmit(onSubmit)}
            style={styles.button}
          />
          
          <View style={styles.dividerContainer}>
            <View style={styles.line} />
            <StyledText text="or" size={14} colors={theme.colors.gray} />
            <View style={styles.line} />
          </View>

          <Pressable style={styles.googleBtn} onPress={handleGoogleSignIn}>
             <Image source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg' }} style={{ width: 24, height: 24 }} />
             <StyledText text="Sign in with Google" size={16} family="Proxima Nova Alt Semibold" colors={theme.colors.black} />
          </Pressable>

          <View style={styles.footer}>
            <StyledText
              text="Don't have an account? "
              size={14}
              colors={theme.colors.gray}
            />
            <StyledText
              text="Sign Up"
              size={14}
              colors={theme.colors.green}
              clicked={() => router.push('/(auth)/signup')}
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
    paddingTop: height * 0.15,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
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
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
    gap: 12,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.lightwhite,
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.colors.lightwhite,
    backgroundColor: theme.colors.white,
    gap: 12,
  },
});
