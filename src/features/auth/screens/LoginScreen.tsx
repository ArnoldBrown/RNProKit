import { View, Text, StyleSheet } from 'react-native';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

import { useAppDispatch } from '../../../store/hooks';
import { loginSuccess } from '../authSlice';
import AppButton from '../../../components/AppButton';
import FormInput from '../../../components/FormInput';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginForm = z.infer<typeof loginSchema>;

const LoginScreen = () => {
  const dispatch = useAppDispatch();

  const {
    control,
    handleSubmit,
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (data: LoginForm) => {
    // mock success
    dispatch(loginSuccess());
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>RNProKit Login</Text>

      <FormInput
        control={control}
        name="email"
        placeholder="Email"
      />

      <FormInput
        control={control}
        name="password"
        placeholder="Password"
        secureTextEntry
      />

      <AppButton title="Login" onPress={handleSubmit(onSubmit)} />
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 24, marginBottom: 24, textAlign: 'center' },
});





// import { View, Text, TextInput, StyleSheet } from 'react-native';
// import { useState } from 'react';
// import { useAppDispatch } from '../../../store/hooks';
// import { loginSuccess } from '../authSlice';
// import AppButton from '../../../components/AppButton';

// const LoginScreen = () => {
//   const dispatch = useAppDispatch();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   const onLogin = () => {
//     // mock validation
//     if (email && password) {
//       dispatch(loginSuccess());
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>RNProKit Login</Text>

//       <TextInput
//         placeholder="Email"
//         value={email}
//         onChangeText={setEmail}
//         style={styles.input}
//       />

//       <TextInput
//         placeholder="Password"
//         value={password}
//         onChangeText={setPassword}
//         secureTextEntry
//         style={styles.input}
//       />

//       <AppButton title="Login" onPress={onLogin} />
//     </View>
//   );
// };

// export default LoginScreen;

// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: 'center', padding: 24 },
//   title: { fontSize: 24, marginBottom: 24, textAlign: 'center' },
//   input: {
//     borderWidth: 1,
//     padding: 12,
//     marginBottom: 12,
//     borderRadius: 8,
//   },
// });
