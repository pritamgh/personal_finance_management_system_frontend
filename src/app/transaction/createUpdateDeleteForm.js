'use client';

import { useEffect, useState } from 'react';
import { Button, HStack, Stack, Textarea, Alert, Flex } from '@chakra-ui/react';
import {
  NumberInputRoot,
  NumberInputField,
} from '@/components/ui/number-input';
import {
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
  DialogActionTrigger,
} from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { LuSquarePlus } from 'react-icons/lu';
import { HiCheck, HiX } from 'react-icons/hi';
import { Radio, RadioGroup } from '@/components/ui/radio';
import { Select } from 'chakra-react-select';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import {
  createTransaction,
  updateTransaction,
  deleteTransaction,
} from './routes';
import { useContextProvider } from '../context/contextProvider';
import { Tooltip } from '@/components/ui/tooltip';

export const CreateTransactionForm = ({ fetchTransactions }) => {
  const [amount, setAmount] = useState(null);
  const [type, setType] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showSubCategories, setShowSubCategories] = useState([]);
  const [isSwitchChecked, setIsSwitchChecked] = useState(false);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertStatus, setAlertStatus] = useState('');

  // Choose categories based on the selected radio button
  const { categories, subCategories } = useContextProvider();
  const toggleCategories =
    type === 1 ? categories.incomeCategories : categories.expenseCategories;
  const toggleSubCategories =
    type === 1
      ? subCategories.incomeSubCategories
      : subCategories.expenseSubCategories;

  const handleCreateTransaction = async (event) => {
    event.preventDefault();
    if (!amount) {
      setAlertMessage('Amount is required.');
      setAlertStatus('warning');
    }
    if (!selectedCategory) {
      setAlertMessage('Category is required.');
      setAlertStatus('warning');
    }
    if (!date) {
      setAlertMessage('Date is required.');
      setAlertStatus('warning');
    }
    if (amount && type && selectedCategory && date) {
      const payload = {
        amount: amount,
        transaction_type_id: type,
        transaction_type_category_id: selectedCategory,
        transaction_type_subcategory_id: selectedSubCategory,
        description: description,
        transaction_date: date,
      };
      setLoading(!loading);
      const result = await createTransaction(payload);
      setLoading(loading);
      if (result.data[1] === 201 && result.data[0].status === 'success') {
        setAlertMessage(result.data[0].message);
        setAlertStatus('success');
        setTimeout(() => {
          setAlertMessage('');
          setAlertStatus('');
        }, 2000); // 2000 ms = 2 sec
        await fetchTransactions();
      } else {
        setAlertMessage('Creation failed. Please try again.');
        setAlertStatus('error');
      }
    }
  };

  useEffect(() => {
    setSelectedCategory(null);
    setShowSubCategories([]);
    setSelectedSubCategory(null);
  }, [type]);

  const handleSetSelectedCategory = (event) => {
    const categoryId = event.value;
    setSelectedCategory(categoryId);
    if (type && toggleSubCategories) {
      if (toggleSubCategories[categoryId]) {
        setShowSubCategories(toggleSubCategories[categoryId]);
      }
    }
  };

  const handleSetIsSwitchChecked = (event) => {
    if (type) {
      setIsSwitchChecked(event.checked);
    } else {
      setAlertMessage('Choose Transaction type(Income/Expense)');
      setAlertStatus('warning');
    }
  };

  const handleResetCreateForm = () => {
    setAmount(null);
    setType(null);
    setSelectedCategory(null);
    setShowSubCategories([]);
    setIsSwitchChecked(false);
    setSelectedSubCategory(null);
    setDescription('');
    setDate(null);
    setAlertMessage('');
    setAlertStatus('');
  };

  return (
    <HStack wrap="wrap" gap="2">
      <DialogRoot onOpenChange={handleResetCreateForm}>
        <Tooltip
          positioning={{ placement: 'top' }}
          content="Add a new Transaction"
        >
          <DialogTrigger asChild>
            <Button variant="surface" colorPalette="blue" size="sm">
              <LuSquarePlus />
              Add
            </Button>
          </DialogTrigger>
        </Tooltip>
        <DialogContent width="400px">
          <DialogHeader>
            <DialogTitle>Create Transaction</DialogTitle>
            {alertMessage && (
              <Alert.Root status={alertStatus}>
                <Alert.Indicator />
                <Alert.Title>{alertMessage}</Alert.Title>
              </Alert.Root>
            )}
          </DialogHeader>
          <form onSubmit={handleCreateTransaction}>
            <DialogBody>
              <Stack gap="6" spacing="2" align="flex-start" maxW="sm" mx="auto">
                <NumberInputRoot
                  maxW="150px"
                  onValueChange={(e) => setAmount(e.value)}
                >
                  <NumberInputField placeholder="Amount" />
                </NumberInputRoot>
                <RadioGroup
                  colorPalette="purple"
                  onValueChange={(e) => setType(e.value)}
                >
                  <HStack gap="4">
                    <Radio value={1}>Income</Radio>
                    <Radio value={2}>Expense</Radio>
                  </HStack>
                </RadioGroup>
                <Flex gap={6}>
                  <Select
                    isDisabled={!type} // Disable until a type radio button is selected
                    options={toggleCategories}
                    selected={selectedCategory}
                    onChange={handleSetSelectedCategory}
                    placeholder="Category"
                  />
                  {/* Conditionally render Expense subcategory select box */}
                  {isSwitchChecked && (
                    <Select
                      options={showSubCategories}
                      selected={selectedSubCategory}
                      onChange={(e) => setSelectedSubCategory(e.value)}
                      placeholder="SubCategory"
                    />
                  )}
                </Flex>
                <Switch
                  colorPalette="purple"
                  size="lg"
                  thumbLabel={{ on: <HiCheck />, off: <HiX /> }}
                  checked={isSwitchChecked}
                  onCheckedChange={handleSetIsSwitchChecked}
                >
                  Sub Category
                </Switch>
                <Textarea
                  placeholder="Description..."
                  onChange={(e) => setDescription(e.target.value)}
                />
                <DatePicker
                  showIcon
                  placeholderText="Date"
                  selected={date}
                  onChange={(date) => setDate(date)}
                />
              </Stack>
            </DialogBody>
            <DialogFooter>
              <DialogActionTrigger asChild>
                <Button variant="outline">Cancel</Button>
              </DialogActionTrigger>
              <Button type="submit" loading={loading} colorPalette="purple">
                Submit
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </DialogRoot>
    </HStack>
  );
};

export const UpdateTransactionForm = ({
  data,
  fetchTransactions,
  setSelection,
}) => {
  const [amount, setAmount] = useState(data.amount);
  const [type, setType] = useState(data.transaction_type_id);
  const [selectedCategory, setSelectedCategory] = useState({
    value: data.transaction_type_category_id,
    label: data.transaction_type_category,
  });
  const [showSubCategories, setShowSubCategories] = useState([]);
  const [isSwitchChecked, setIsSwitchChecked] = useState(
    data.transaction_type_subcategory_id ? true : false
  );
  const [selectedSubCategory, setSelectedSubCategory] = useState(
    data.transaction_type_subcategory_id
      ? {
          value: data.transaction_type_subcategory_id,
          label: data.transaction_type_subcategory,
        }
      : null
  );
  const [description, setDescription] = useState(data.description);
  const [date, setDate] = useState(new Date(data.transaction_date));
  const [loading, setLoading] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertStatus, setAlertStatus] = useState('');

  const { categories, subCategories } = useContextProvider();
  const toggleCategories =
    type === 1 ? categories.incomeCategories : categories.expenseCategories;
  const toggleSubCategories =
    type === 1
      ? subCategories.incomeSubCategories
      : subCategories.expenseSubCategories;

  useEffect(() => {
    setShowSubCategories(toggleSubCategories[selectedCategory.value]);
  });

  const handleUpdateTransaction = async (event) => {
    event.preventDefault();
    if (!amount) {
      setAlertMessage('Amount is required.');
      setAlertStatus('warning');
    }
    if (!selectedCategory) {
      setAlertMessage('Category is required.');
      setAlertStatus('warning');
    }
    if (!date) {
      setAlertMessage('Date is required.');
      setAlertStatus('warning');
    }
    if (amount && type && selectedCategory && date) {
      const payload = {
        amount: amount,
        transaction_type_id: type,
        transaction_type_category_id: selectedCategory.value,
        transaction_type_subcategory_id: selectedSubCategory
          ? selectedSubCategory.value
          : null,
        description: description,
        transaction_date: date,
      };
      setLoading(!loading);
      const result = await updateTransaction(data.id, payload);
      setLoading(loading);
      if (result.data[1] === 200 && result.data[0].status === 'success') {
        setAlertMessage(result.data[0].message);
        setAlertStatus('success');
        setTimeout(() => {
          setAlertMessage('');
          setAlertStatus('');
          setSelection([]); // make setSelection empty to uncheck. By uncheking it will close the action bar also.
        }, 2000);
        await fetchTransactions();
      } else {
        setAlertMessage('Updation failed. Please try again.');
        setAlertStatus('error');
      }
    }
  };

  const handleSetSelectedCategory = (event) => {
    const categoryId = event.value;
    setSelectedCategory({ value: categoryId, label: event.label });
    if (type && toggleSubCategories) {
      if (toggleSubCategories[categoryId]) {
        setShowSubCategories(toggleSubCategories[categoryId]);
      }
    }
  };

  const handleSetSelectedSubCategory = (event) => {
    const subCategoryId = event.value;
    setSelectedSubCategory({ value: subCategoryId, label: event.label });
  };

  const handleSetIsSwitchChecked = (event) => {
    if (type) {
      setIsSwitchChecked(event.checked);
    } else {
      setAlertMessage('Choose Transaction type(Income/Expense)');
      setAlertStatus('warning');
    }
  };

  return (
    <HStack wrap="wrap" gap="2">
      <DialogContent width="400px">
        <DialogHeader>
          <DialogTitle>Update Transaction</DialogTitle>
          {alertMessage && (
            <Alert.Root status={alertStatus}>
              <Alert.Indicator />
              <Alert.Title>{alertMessage}</Alert.Title>
            </Alert.Root>
          )}
        </DialogHeader>
        <form onSubmit={handleUpdateTransaction}>
          <DialogBody>
            <Stack gap="6" spacing="2" align="flex-start" maxW="sm" mx="auto">
              <NumberInputRoot
                maxW="150px"
                value={amount}
                onValueChange={(e) => setAmount(e.value)}
              >
                <NumberInputField placeholder="Amount" />
              </NumberInputRoot>
              <RadioGroup
                colorPalette="purple"
                value={type}
                onValueChange={(e) => setType(e.value)}
              >
                <HStack gap="4">
                  <Radio value={1}>Income</Radio>
                  <Radio value={2}>Expense</Radio>
                </HStack>
              </RadioGroup>
              <Flex gap={6}>
                <Select
                  options={toggleCategories}
                  value={selectedCategory}
                  onChange={handleSetSelectedCategory}
                  placeholder="Category"
                />
                {isSwitchChecked && (
                  <Select
                    options={showSubCategories}
                    value={selectedSubCategory}
                    onChange={handleSetSelectedSubCategory}
                    placeholder="SubCategory"
                  />
                )}
              </Flex>
              <Switch
                colorPalette="purple"
                size="lg"
                thumbLabel={{ on: <HiCheck />, off: <HiX /> }}
                checked={isSwitchChecked}
                onCheckedChange={handleSetIsSwitchChecked}
              >
                Sub Category
              </Switch>
              <Textarea
                placeholder="Description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <DatePicker
                showIcon
                placeholderText="Date"
                selected={date}
                onChange={(date) => setDate(date)}
              />
            </Stack>
          </DialogBody>
          <DialogFooter>
            <DialogActionTrigger asChild>
              <Button variant="outline">Cancel</Button>
            </DialogActionTrigger>
            <Button type="submit" loading={loading} colorPalette="purple">
              Submit
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </HStack>
  );
};

export const DeleteTransaction = ({ ids, fetchTransactions, setSelection }) => {
  const [loading, setLoading] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertStatus, setAlertStatus] = useState('');

  const handleDeleteTransaction = async (event) => {
    event.preventDefault();
    setLoading(!loading);
    const result = await deleteTransaction(ids[0]);
    setLoading(loading);
    if (result.data[1] === 200 && result.data[0].status === 'success') {
      setAlertMessage(result.data[0].message);
      setAlertStatus('success');
      setTimeout(() => {
        setAlertMessage('');
        setAlertStatus('');
        setSelection([]);
      }, 1000);
      await fetchTransactions();
    } else {
      setAlertMessage('Deletion failed. Please try again.');
      setAlertStatus('error');
    }
  };

  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Delete Transaction</DialogTitle>
        {alertMessage && (
          <Alert.Root status={alertStatus}>
            <Alert.Indicator />
            <Alert.Title>{alertMessage}</Alert.Title>
          </Alert.Root>
        )}
      </DialogHeader>
      <form onSubmit={handleDeleteTransaction}>
        <DialogBody>
          <DialogDescription>
            Are you sure you want to delete Transaction?
          </DialogDescription>
        </DialogBody>
        <DialogFooter>
          <DialogActionTrigger asChild>
            <Button variant="outline">Cancel</Button>
          </DialogActionTrigger>
          <Button type="submit" loading={loading} colorPalette="red">
            Delete
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
};
