'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Input, Button, Stack, Alert } from '@chakra-ui/react';
import { PasswordInput } from '@/components/ui/password-input';
import { InputGroup } from '@/components/ui/input-group';
import { MdEmail, MdPassword } from 'react-icons/md';
import api from '../Api';

const Login = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertStatus, setAlertStatus] = useState('');

  const loginUser = async (email, password) => {
    try {
      console.log(email, password);
      const response = await api.post('/user/auth/login/', {
        email,
        password,
      });
      if (response.data[1] === 200 && response.data[0].status === 'success') {
        const accessToken = response.data[0].access_token;
        localStorage.setItem('accessToken', accessToken);
        setAlertMessage(response.data[0].message);
        setAlertStatus('success');
        return accessToken;
      } else if (
        response.data[1] === 401 &&
        response.data[0].status === 'error'
      ) {
        setAlertMessage(response.data[0].message);
        setAlertStatus('error');
      }
    } catch (error) {
      console.log('Login failed.');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(!loading);
    const token = await loginUser(email, password);
    setLoading(loading);
    setTimeout(() => {
      setAlertMessage('');
      setAlertStatus('');
    }, 2000);
    if (token) {
      router.push('/main');
    }
  };

  useEffect(() => {
    // Prefetch the dashboard page
    router.prefetch('/main');
  }, [router]);

  return (
    <form onSubmit={handleLogin}>
      <Stack spacing="6" align="flex-start" maxW="sm" mx="auto" p="4">
        <InputGroup pos="relative" w="full" startElement={<MdEmail />}>
          <Input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </InputGroup>
        <InputGroup pos="relative" w="full" startElement={<MdPassword />}>
          <PasswordInput
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </InputGroup>
        <Button
          type="submit"
          variant="solid"
          colorPalette="purple"
          w="full"
          loading={loading}
        >
          Submit
        </Button>
        {alertMessage && (
          <Alert.Root status={alertStatus}>
            <Alert.Indicator />
            <Alert.Title>{alertMessage}</Alert.Title>
          </Alert.Root>
        )}
      </Stack>
    </form>
  );
};

export default Login;
