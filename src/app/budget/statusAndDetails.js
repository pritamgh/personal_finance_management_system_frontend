'use client';

import { useState } from 'react';
import { Button, Status, Card, HStack, Text, Progress } from '@chakra-ui/react';
import {
  DialogActionTrigger,
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { getBudgetStatus } from './routes';

export const BudgetStatus = ({ id }) => {
  const [amountSpent, setAmountSpent] = useState(null);
  const [amountRemaining, setAmountRemaining] = useState(null);
  const [percentage, setPercentage] = useState(null);
  const [budgetAlert, setBudgetAlert] = useState('');

  const fetchBudgetStatus = async () => {
    const result = await getBudgetStatus(id);
    if (result.data[1] === 200 && result.data[0].status === 'success') {
      const status = result.data[0].data;
      setAmountSpent(status.amount_spent);
      setAmountRemaining(status.amount_remaining);
      setPercentage(status.percentage);
      setBudgetAlert(status.alert);
    } else {
      console.log('Creation failed. Please try again.');
    }
  };

  let progressColor = 'green'; // Default color
  if (percentage >= 80) {
    progressColor = 'red';
  } else if (percentage >= 60) {
    progressColor = 'orange';
  }

  return (
    <DialogRoot size="sm">
      <DialogTrigger onClick={fetchBudgetStatus} asChild>
        <Status.Root colorPalette="green">
          <Status.Indicator />
          Active
        </Status.Root>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Status</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <Text textStyle="xl" fontWeight="400" letterSpacing="tight" mt="4">
            Amount Spent: {amountSpent}
          </Text>
          <Text textStyle="lg" fontWeight="250" letterSpacing="tight" mt="4">
            Amount Remaining: {amountRemaining}
          </Text>
          <Progress.Root
            defaultValue={percentage}
            maxW="sm"
            mt="4"
            colorPalette={progressColor}
          >
            <HStack gap="5">
              <Progress.Label>
                {' '}
                <Text textStyle="lg" fontWeight="250">
                  Spent Percentage:
                </Text>
              </Progress.Label>
              <Progress.Track flex="1">
                <Progress.Range />
              </Progress.Track>
              <Progress.ValueText>{percentage}%</Progress.ValueText>
            </HStack>
          </Progress.Root>
          <Text textStyle="md" fontWeight="250" letterSpacing="tight" mt="10">
            {budgetAlert}
          </Text>
        </DialogBody>
        <DialogFooter>
          <DialogActionTrigger asChild>
            <Button variant="solid" colorPalette="purple">
              Okay
            </Button>
          </DialogActionTrigger>
        </DialogFooter>
        <DialogCloseTrigger />
      </DialogContent>
    </DialogRoot>
  );
};
