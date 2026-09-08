import React, { useReducer } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ActivityIndicator } from 'react-native';

type State = {
  email: string;
  password: string;
  error: string;
  isSubmitting: boolean;
};

type Action = 
  | { type: 'SET_EMAIL'; payload: string }
  | { type: 'SET_PASSWORD'; payload: string }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'START_SUBMIT' }
  | { type: 'SUCCESS_SUBMIT' }
  | { type: 'RESET' };

const initialState: State = {
  email: '',
  password: '',
  error: '',
  isSubmitting: false,
};

function formReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_EMAIL':
      return { ...state, email: action.payload, error: '' };

    case 'SET_PASSWORD':
      return { ...state, password: action.payload, error: '' };

    case 'SET_ERROR':
      return { ...state, error: action.payload, isSubmitting: false };

    case 'START_SUBMIT':
      return { ...state, isSubmitting: true, error: '' };

    case 'SUCCESS_SUBMIT':
      return { ...state, isSubmitting: false, error: 'Đăng nhập thành công!' };

    case 'RESET':
      return initialState;

    default:
      return state;
  }
}

export default function LoginFormScreen() {
  const [state, dispatch] = useReducer(formReducer, initialState);

  const handleLogin = () => {
    if (!state.email || !state.password) {
      dispatch({
        type: 'SET_ERROR',
        payload: 'Vui lòng nhập đầy đủ thông tin',
      });
      return;
    }

    if (!state.email.includes('@')) {
      dispatch({
        type: 'SET_ERROR',
        payload: 'Email không hợp lệ (thiếu ký tự @)',
      });
      return;
    }

    if (state.password.length < 6) {
      dispatch({
        type: 'SET_ERROR',
        payload: 'Mật khẩu phải có ít nhất 6 ký tự',
      });
      return;
    }

    dispatch({ type: 'START_SUBMIT' });
    setTimeout(() => {
      dispatch({ type: 'SUCCESS_SUBMIT' });
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quản lý Form Đăng Nhập</Text>

      <TextInput
        style={styles.input}
        value={state.email}
        onChangeText={text =>
          dispatch({ type: 'SET_EMAIL', payload: text })
        }
        placeholder="Email"
        placeholderTextColor="#888"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        value={state.password}
        onChangeText={text =>
          dispatch({ type: 'SET_PASSWORD', payload: text })
        }
        placeholder="Mật khẩu"
        placeholderTextColor="#888"
        secureTextEntry
      />

      {state.error ? (
        <Text style={[styles.message, state.error.includes('thành công') ? styles.successText : styles.errorText]}>
          {state.error}
        </Text>
      ) : null}

      {state.isSubmitting ? (
        <ActivityIndicator size="small" color="#0000ff" />
      ) : (
        <View style={styles.buttonGroup}>
          <Button title="Đăng nhập" onPress={handleLogin} />
          <View style={styles.spacer} />
          <Button title="Đặt lại" color="#d9534f" onPress={() => dispatch({ type: 'RESET' })} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#fff',
    gap: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
  },
  message: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
  },
  errorText: {
    color: 'red',
  },
  successText: {
    color: 'green',
  },
  buttonGroup: {
    marginTop: 8,
  },
  spacer: {
    height: 10,
  },
});