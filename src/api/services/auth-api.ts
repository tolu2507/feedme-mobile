import { useMutation, useQuery } from '@tanstack/react-query';
import userAuth from '../../services/onboardeing/index';
import apiService from '../common/api-service';

// Use the internal axios instance from apiService for the client parameter
const client = apiService.getInstance();

export const useSignUpMutation = () => {
  return useMutation({
    mutationFn: (data: { email: string; password: string; name: string }) => userAuth.signup(client, data),
  });
};

export const useSignInMutation = () => {
  return useMutation({
    mutationFn: (data: { email: string; password: string }) => userAuth.signin(client, data),
  });
};

export const useSignInWithAuthMutation = () => {
  return useMutation({
    mutationFn: (data: { provider: 'google' | 'apple'; id: string }) => userAuth.signinwithauth(client, data),
  });
};

export const useSignOutMutation = () => {
  return useMutation({
    mutationFn: () => userAuth.signout(client),
  });
};

export const useForgotPasswordMutation = () => {
  return useMutation({
    mutationFn: (data: { newPassword: string }) => userAuth.forgotpassword(client, data),
  });
};

export const useUserQuery = () => {
  return useQuery({
    queryKey: ['user'],
    queryFn: () => userAuth.getuser(client),
  });
};
