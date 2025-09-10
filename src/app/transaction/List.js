'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Table,
  HStack,
  Button,
  Flex,
  Center,
  Alert,
} from '@chakra-ui/react';
import { LuTrash2 } from 'react-icons/lu';
import { FiEdit } from 'react-icons/fi';
import {
  ActionBarContent,
  ActionBarRoot,
  ActionBarSelectionTrigger,
  ActionBarSeparator,
} from '@/components/ui/action-bar';
import {
  DialogRoot,
  DialogTrigger,
  DialogContent,
  DialogBody,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogActionTrigger,
} from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import {
  PaginationItems,
  PaginationNextTrigger,
  PaginationPrevTrigger,
  PaginationRoot,
} from '@/components/ui/pagination';
import { getTransactions } from './routes';
import {
  CreateTransactionForm,
  UpdateTransactionForm,
  DeleteTransaction,
} from './createUpdateDeleteForm';
import { Search, Filter, Order, GroupView } from './searchFilterOrder';
import { categoryIcons, formattedDateTime } from '../utils';

const TransactionList = () => {
  const router = useRouter();
  const [transactions, setTransactions] = useState([]);

  // Used for Searching
  const [searchTerm, setSearchTerm] = useState('');

  // Used for Filtering
  const [checkTransactionType, setCheckTransactionType] = useState(0);
  const [selectedIncomeCategory, setSelectedIncomeCategory] = useState([]);
  const [selectedExpenseCategory, setSelectedExpenseCategory] = useState([]);
  const [selectedExpenseSubCategory, setSelectedExpenseSubCategory] = useState(
    []
  );
  const [amountRange, setAmountRange] = useState([]);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  // Used for Sorting
  const [orderBy, setOrderBy] = useState('');

  // Used for Grouping
  const [groupBy, setGroupBy] = useState('');

  // Used for Pagination
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [count, setCount] = useState(0);

  // Used for transaction form update
  const [updateData, setUpdateData] = useState({});

  // User for checkbox selection
  const [selection, setSelection] = useState([]);
  const hasSelection = selection.length > 0;
  const indeterminate = hasSelection && selection.length < transactions.length;

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!localStorage.getItem('accessToken')) {
      router.push('/login');
    }
  }, [router]);

  // Fetch transactions
  const fetchTransactions = async () => {
    try {
      const params = {};
      if (searchTerm) {
        params['q'] = searchTerm;
      }
      if (checkTransactionType === 1 || checkTransactionType === 2) {
        params['transaction_type_id'] = checkTransactionType;
      }
      if (selectedIncomeCategory) {
        params['income_category_ids'] = selectedIncomeCategory;
      }
      if (selectedExpenseCategory) {
        params['expense_category_ids'] = selectedExpenseCategory;
      }
      if (selectedExpenseSubCategory) {
        params['expense_subcategory_ids'] = selectedExpenseSubCategory;
      }
      if (
        amountRange[0] >= 0 &&
        !isNaN(amountRange[0]) &&
        amountRange[1] > 0 &&
        !isNaN(amountRange[1])
      ) {
        params['min_amount'] = amountRange[0];
        params['max_amount'] = amountRange[1];
      }
      if (startDate && endDate) {
        params['start_date'] = startDate;
        params['end_date'] = endDate;
      }
      if (orderBy) {
        params['order_by'] = orderBy;
      }
      if (groupBy) {
        params['group_by'] = groupBy;
      }
      params['page_number'] = page;
      params['page_size'] = pageSize;

      const result = await getTransactions(params);
      if (result.data[1] === 200 && result.data[0].status === 'success') {
        setTransactions(result.data[0].data || []);
        setCount(result.data[0].count);
      } else {
        console.log('Error fetching transactions:', result.data[0].message);
      }
    } catch (error) {
      console.error('Error fetching transactions:', error);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [page, pageSize]);

  const handlePage = (event) => {
    setPage(event.page);
  };

  // Transaction datas and selection
  const rows = transactions.map((transaction) => (
    <Table.Row
      key={transaction.id}
      data-selected={selection.includes(transaction.id) ? '' : undefined}
    >
      <Table.Cell>
        <Checkbox
          top="1"
          aria-label="Select row"
          onCheckedChange={(changes) => {
            setSelection((prev) =>
              changes.checked
                ? [...prev, transaction.id]
                : selection.filter((id) => id !== transaction.id)
            );
            setUpdateData({
              id: transaction.id,
              amount: transaction.amount,
              transaction_type_id: transaction.transaction_type_id,
              transaction_type_category_id:
                transaction.transaction_type_category_id,
              transaction_type_category: transaction.transaction_type_category,
              transaction_type_subcategory_id:
                transaction.transaction_type_subcategory_id,
              transaction_type_subcategory:
                transaction.transaction_type_subcategory,
              description: transaction.description,
              transaction_date: transaction.transaction_date,
            });
          }}
        />
      </Table.Cell>
      <Table.Cell>{transaction.transaction_type}</Table.Cell>
      <Table.Cell>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {categoryIcons.get(transaction.transaction_type_category) || null}
          <span style={{ marginLeft: '10px' }}>
            {transaction.transaction_type_category}
          </span>
        </div>
      </Table.Cell>
      <Table.Cell>{transaction.transaction_type_subcategory}</Table.Cell>
      <Table.Cell>{transaction.amount}</Table.Cell>
      <Table.Cell>{formattedDateTime(transaction.transaction_date)}</Table.Cell>
      <Table.Cell>{transaction.description}</Table.Cell>
    </Table.Row>
  ));

  return (
    <Box maxW="1080px" mx="auto">
      <Flex justify="space-between" paddingTop={2}>
        {/* Create */}
        <Box p="4">
          <CreateTransactionForm fetchTransactions={fetchTransactions} />
        </Box>
        {/* / Create */}

        {/* Search Filter Order */}
        <Box p="4">
          <HStack gap={4}>
            <Search
              fetchTransactions={fetchTransactions}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
            <Filter
              fetchTransactions={fetchTransactions}
              checkTransactionType={checkTransactionType}
              setCheckTransactionType={setCheckTransactionType}
              selectedIncomeCategory={selectedIncomeCategory}
              setSelectedIncomeCategory={setSelectedIncomeCategory}
              selectedExpenseCategory={selectedExpenseCategory}
              setSelectedExpenseCategory={setSelectedExpenseCategory}
              selectedExpenseSubCategory={selectedExpenseSubCategory}
              setSelectedExpenseSubCategory={setSelectedExpenseSubCategory}
              amountRange={amountRange}
              setAmountRange={setAmountRange}
              startDate={startDate}
              setStartDate={setStartDate}
              endDate={endDate}
              setEndDate={setEndDate}
            />
            <Order
              fetchTransactions={fetchTransactions}
              orderBy={orderBy}
              setOrderBy={setOrderBy}
            />
            <GroupView
              fetchTransactions={fetchTransactions}
              groupBy={groupBy}
              setGroupBy={setGroupBy}
            />
          </HStack>
        </Box>
        {/* / Search Filter Order */}
      </Flex>

      {/* Transaction Table */}
      <Table.Root size="sm">
        <Table.Header>
          <Table.Row bg="bg.subtle">
            <Table.ColumnHeader></Table.ColumnHeader>
            <Table.ColumnHeader>Type</Table.ColumnHeader>
            <Table.ColumnHeader>Category</Table.ColumnHeader>
            <Table.ColumnHeader>Sub Category</Table.ColumnHeader>
            <Table.ColumnHeader>Amount</Table.ColumnHeader>
            <Table.ColumnHeader>Date</Table.ColumnHeader>
            <Table.ColumnHeader>Description</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>{rows}</Table.Body>
      </Table.Root>
      {/* / Transaction Table */}

      <ActionBarRoot open={hasSelection}>
        <ActionBarContent>
          <ActionBarSelectionTrigger>
            {selection.length} selected
          </ActionBarSelectionTrigger>
          <ActionBarSeparator />

          {/* Update */}
          <DialogRoot>
            <DialogTrigger asChild>
              <Button variant="surface" colorPalette="green" size="sm">
                <FiEdit />
                Update
              </Button>
            </DialogTrigger>
            {selection.length == 1 ? (
              <UpdateTransactionForm
                data={updateData}
                fetchTransactions={fetchTransactions}
                setSelection={setSelection}
              />
            ) : (
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Update Transaction</DialogTitle>
                </DialogHeader>
                <DialogBody>
                  <DialogDescription>
                    <Alert.Root status="warning">
                      <Alert.Indicator />
                      <Alert.Title>
                        Updating more than 1 transaction at a time is not
                        allowed.
                      </Alert.Title>
                    </Alert.Root>
                  </DialogDescription>
                </DialogBody>
                <DialogFooter>
                  <DialogActionTrigger asChild>
                    <Button variant="solid" colorPalette="purple">
                      Got it !
                    </Button>
                  </DialogActionTrigger>
                </DialogFooter>
              </DialogContent>
            )}
          </DialogRoot>
          {/* / Update */}

          {/* Delete */}
          <DialogRoot>
            <DialogTrigger asChild>
              <Button variant="surface" colorPalette="red" size="sm">
                <LuTrash2 />
                Delete
              </Button>
            </DialogTrigger>
            {selection.length > 0 && selection.length <= 5 ? (
              <DeleteTransaction
                ids={selection}
                fetchTransactions={fetchTransactions}
                setSelection={setSelection}
              />
            ) : (
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Delete Transaction</DialogTitle>
                </DialogHeader>
                <DialogBody>
                  <DialogDescription>
                    <Alert.Root status="warning">
                      <Alert.Indicator />
                      <Alert.Title>
                        Deleting more than 5 transactions at a time is not
                        allowed.
                      </Alert.Title>
                    </Alert.Root>
                  </DialogDescription>
                </DialogBody>
                <DialogFooter>
                  <DialogActionTrigger asChild>
                    <Button variant="solid" colorPalette="purple">
                      Got it !
                    </Button>
                  </DialogActionTrigger>
                </DialogFooter>
              </DialogContent>
            )}
          </DialogRoot>
          {/* / Delete */}
        </ActionBarContent>
      </ActionBarRoot>

      {/* Pagination */}
      <Center>
        <PaginationRoot
          page={page}
          count={count}
          pageSize={pageSize}
          onPageChange={handlePage}
        >
          <HStack>
            <PaginationPrevTrigger />
            <PaginationItems />
            <PaginationNextTrigger />
          </HStack>
        </PaginationRoot>
      </Center>
      {/* / Pagination */}
    </Box>
  );
};

export default TransactionList;
