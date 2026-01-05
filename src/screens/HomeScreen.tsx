import { View, Text, StyleSheet } from 'react-native';
import AppButton from '../components/AppButton';
import { useAppDispatch } from '../store/hooks';
import { logout } from '../features/auth/authSlice';

const HomeScreen = () => {
  const dispatch = useAppDispatch();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome to RNProKit 🚀</Text>
      <AppButton title="Logout" onPress={() => dispatch(logout())} />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 22, marginBottom: 20 },
});
