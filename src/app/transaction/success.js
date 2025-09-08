import { Alert } from '@chakra-ui/react';

export const successMessage = ({ message }) => {
  return setTimeout(() => {
    message && (
      <Alert.Root
        status="success"
        style={{
          position: 'absolute',
          top: 0,
          width: '100%',
          zIndex: 10,
        }}
      >
        <Alert.Indicator />
        <Alert.Title>{message}</Alert.Title>
      </Alert.Root>
    );
  }, 10000);
};
