import { View, Text, TextInput, StyleSheet } from 'react-native';
import { useState } from 'react';
import { useAppDispatch } from '../../../store/hooks';
import { loginSuccess } from '../authSlice';
import AppButton from '../../../components/AppButton';

const LoginScreen = () => {
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onLogin = () => {
    // mock validation
    if (email && password) {
      dispatch(loginSuccess());
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>RNProKit Login</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <AppButton title="Login" onPress={onLogin} />
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 24, marginBottom: 24, textAlign: 'center' },
  input: {
    borderWidth: 1,
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
  },
});
