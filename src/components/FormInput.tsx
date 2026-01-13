import { View, TextInput, Text, StyleSheet } from 'react-native';
import { Control, Controller } from 'react-hook-form';

type Props = {
  control: Control<any>;
  name: string;
  placeholder: string;
  secureTextEntry?: boolean;
};

const FormInput = ({ control, name, placeholder, secureTextEntry }: Props) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <View style={styles.container}>
          <TextInput
            placeholder={placeholder}
            value={value}
            onChangeText={onChange}
            secureTextEntry={secureTextEntry}
            style={[styles.input, error && styles.errorBorder]}
          />
          {error && <Text style={styles.error}>{error.message}</Text>}
        </View>
      )}
    />
  );
};

export default FormInput;

const styles = StyleSheet.create({
  container: { marginBottom: 12 },
  input: {
    borderWidth: 1,
    padding: 12,
    borderRadius: 8,
  },
  errorBorder: {
    borderColor: 'red',
  },
  error: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
  },
});
