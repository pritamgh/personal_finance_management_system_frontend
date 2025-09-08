'use client';

import { useState } from 'react';
import {
  Button,
  ButtonGroup,
  HStack,
  Stack,
  Alert,
  IconButton,
} from '@chakra-ui/react';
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
} from '@/components/ui/dialog';
import { LuSquarePlus } from 'react-icons/lu';
import { HiCheck, HiX } from 'react-icons/hi';
import { Select } from 'chakra-react-select';
import { Switch } from '@/components/ui/switch';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { createBudget, deleteBudget } from './routes';
import { useContextProvider } from '../context/contextProvider';

export const CreateBudgetForm = ({ fetchBudgets }) => {
  const [amount, setAmount] = useState();
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showSubCategories, setShowSubCategories] = useState([]);
  const [isSwitchChecked, setIsSwitchChecked] = useState(false);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertStatus, setAlertStatus] = useState('');

  const { categories, subCategories } = useContextProvider();
  const expenseCategories = categories.expenseCategories;
  const expenseSubCategories = subCategories.expenseSubCategories;

  const handleCreateBudget = async (event) => {
    event.preventDefault();
    if (!amount) {
      setAlertMessage('Amount is required.');
      setAlertStatus('warning');
    }
    if (!selectedCategory) {
      setAlertMessage('Category is required.');
      setAlertStatus('warning');
    }
    if (!startDate && !endDate) {
      setAlertMessage('Start and End Date is required.');
      setAlertStatus('warning');
    }
    if (amount && selectedCategory && startDate && endDate) {
      const payload = {
        amount: amount,
        transaction_type_category_id: selectedCategory,
        transaction_type_subcategory_id: selectedSubCategory,
        start_date: startDate,
        end_date: endDate,
      };
      setLoading(true);
      const result = await createBudget(payload);
      setLoading(false);
      if (result.data[1] === 201 && result.data[0].status === 'success') {
        setAlertMessage(result.data[0].message);
        setAlertStatus('success');
        await fetchBudgets();
      } else {
        setAlertMessage('Creation failed. Please try again.');
        setAlertStatus('error');
      }
    }
  };

  const handleSetSelectedCategory = (event) => {
    const categoryId = event.value;
    setSelectedCategory(categoryId);
    if (expenseSubCategories[categoryId]) {
      setShowSubCategories(expenseSubCategories[categoryId]);
    }
  };

  const handleDateRange = (date) => {
    const [start, end] = date;
    setStartDate(start);
    setEndDate(end);
  };

  const handleResetCreateForm = () => {
    setAmount(null);
    setSelectedCategory(null);
    setShowSubCategories([]);
    setIsSwitchChecked(false);
    setSelectedSubCategory(null);
    setStartDate(null);
    setEndDate(null);
    setAlertMessage('');
    setAlertStatus('');
  };

  return (
    <HStack wrap="wrap" gap="2">
      <DialogRoot
        onOpenChange={handleResetCreateForm}
        placement="top"
        motionPreset="slide-in-bottom"
      >
        <DialogTrigger asChild>
          <IconButton aria-label="Add" variant="plain" colorPalette="blue">
            <LuSquarePlus /> Add Budget
          </IconButton>
        </DialogTrigger>
        <DialogContent width="400px">
          <DialogHeader>
            <DialogTitle>Create Budget</DialogTitle>
            {alertMessage && (
              <Alert.Root status={alertStatus}>
                <Alert.Indicator />
                <Alert.Title>{alertMessage}</Alert.Title>
              </Alert.Root>
            )}
          </DialogHeader>
          <form onSubmit={handleCreateBudget}>
            <DialogBody>
              <Stack gap="6" spacing="2" align="flex-start" maxW="sm" mx="auto">
                <NumberInputRoot
                  maxW="150px"
                  onValueChange={(e) => setAmount(e.value)}
                >
                  <NumberInputField placeholder="Amount" />
                </NumberInputRoot>
                <Select
                  options={expenseCategories}
                  selected={selectedCategory}
                  onChange={handleSetSelectedCategory}
                  placeholder="Category"
                />
                {isSwitchChecked && (
                  <Select
                    options={showSubCategories}
                    selected={selectedSubCategory}
                    onChange={(e) => setSelectedSubCategory(e.value)}
                    placeholder="SubCategory"
                  />
                )}
                <Switch
                  colorPalette="teal"
                  size="lg"
                  thumbLabel={{ on: <HiCheck />, off: <HiX /> }}
                  checked={isSwitchChecked}
                  onCheckedChange={(e) => setIsSwitchChecked(e.checked)}
                >
                  Sub Category
                </Switch>
                <DatePicker
                  showIcon
                  placeholderText="Date"
                  onChange={handleDateRange}
                  selectsRange
                  startDate={startDate}
                  endDate={endDate}
                />
                <ButtonGroup w="full" colorPalette="purple">
                  <Button type="submit" loading={loading} w="full">
                    Submit
                  </Button>
                </ButtonGroup>
              </Stack>
            </DialogBody>
          </form>
        </DialogContent>
      </DialogRoot>
    </HStack>
  );
};

// export const UpdateTransactionForm = ({
//   data,
//   incomeCategories,
//   expenseCategories,
// }) => {
//   console.log("All data: ", data);
//   const [amount, setAmount] = useState(data.amount);
//   const [type, setType] = useState(data.transaction_type);
//   const [selectedCategory, setSelectedCategory] = useState(
//     data.transaction_type_category
//   );
//   const [description, setDescription] = useState(data.description);
//   const [date, setDate] = useState(new Date(data.transaction_date));
//   const [loading, setLoading] = useState(false);

//   // Choose categories based on the selected radio button
//   const categories = type === "income" ? incomeCategories : expenseCategories;

//   const handleUpdateTransaction = async (event) => {
//     event.preventDefault();
//     console.log(amount, type, selectedCategory, description, date);
//     if (!amount || !type || !selectedCategory || !date) {
//       console.log("Please fill all these fields");
//       return;
//     }
//     setLoading(true);
//     const result = await updateTransaction(
//       data.id,
//       amount,
//       type,
//       selectedCategory,
//       description,
//       date
//     );
//     setLoading(false);
//     if (result[1] === 200 && result[0].status === "success") {
//       console.log(result[0].message);
//       window.location.reload();
//     } else {
//       console.log("Updation failed.");
//     }
//   };

//   return (
//     <HStack wrap="wrap" gap="4">
//       <DialogContent>
//         <DialogHeader>
//           <DialogTitle>Update Transaction</DialogTitle>
//         </DialogHeader>
//         <form onSubmit={handleUpdateTransaction}>
//           <DialogBody>
//             <Stack
//               gap="6"
//               spacing="6"
//               align="flex-start"
//               maxW="sm"
//               mx="auto"
//               p="4"
//             >
//               <NumberInputRoot
//                 maxW="150px"
//                 value={amount}
//                 onValueChange={(e) => setAmount(e.value)}
//               >
//                 <NumberInputField placeholder="Amount" />
//               </NumberInputRoot>
//               <RadioGroup value={type} onValueChange={(e) => setType(e.value)}>
//                 <HStack gap="4">
//                   <Radio value="income">Income</Radio>
//                   <Radio value="expense">Expense</Radio>
//                 </HStack>
//               </RadioGroup>
//               <Select
//                 tagColorPalette="purple"
//                 options={categories}
//                 onChange={(e) => setSelectedCategory(e.value)}
//               />
//               <Textarea
//                 placeholder="Description..."
//                 value={description}
//                 onChange={(e) => setDescription(e.target.value)}
//               />
//               <DatePicker
//                 selected={date}
//                 onChange={(date) => setDate(date)}
//                 inline
//               />
//               <ButtonGroup w="full" colorPalette="purple">
//                 <Button
//                   type="submit"
//                   loading={loading}
//                   onClick={() => setLoading(!loading)}
//                   w="full"
//                 >
//                   Submit
//                 </Button>
//               </ButtonGroup>
//             </Stack>
//           </DialogBody>
//         </form>
//       </DialogContent>
//     </HStack>
//   );
// };

export const DeleteBudget = ({ ids, fetchBudgets, setOpenDeleteDialog }) => {
  const [loading, setLoading] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertStatus, setAlertStatus] = useState('');

  const handleDeleteBudget = async (event) => {
    event.preventDefault();
    setLoading(true);
    const result = await deleteBudget(ids[0]);
    setLoading(false);
    if (result[1] === 200 && result[0].status === 'success') {
      setAlertMessage(result[0].message);
      setAlertStatus('success');
      await fetchBudgets();
    } else {
      setAlertMessage('Deletion failed. Please try again.');
      setAlertStatus('error');
    }
  };

  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Delete Budget</DialogTitle>
        {alertMessage && (
          <Alert.Root status={alertStatus}>
            <Alert.Indicator />
            <Alert.Title>{alertMessage}</Alert.Title>
          </Alert.Root>
        )}
      </DialogHeader>
      <form onSubmit={handleDeleteBudget}>
        <DialogBody>
          <DialogDescription>
            Are you sure you want to delete Budget?
          </DialogDescription>
        </DialogBody>
        <DialogFooter>
          <Button variant="outline" onClick={(e) => setOpenDeleteDialog(false)}>
            Cancel
          </Button>
          <Button type="submit" loading={loading} colorPalette="red">
            Delete
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
};
