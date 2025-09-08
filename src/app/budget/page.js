import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Input,
  Table,
  HStack,
  Button,
  Flex,
  Center,
  IconButton,
} from '@chakra-ui/react';
import { LuSearch, LuTrash2 } from 'react-icons/lu';
import { FiEdit } from 'react-icons/fi';
import { InputGroup } from '@/components/ui/input-group';
import {
  ActionBarContent,
  ActionBarRoot,
  ActionBarSelectionTrigger,
  ActionBarSeparator,
} from '@/components/ui/action-bar';
import { DialogRoot, DialogTrigger } from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import {
  MenuContent,
  MenuRadioItem,
  MenuRadioItemGroup,
  MenuRoot,
  MenuTrigger,
  MenuSeparator,
} from '@/components/ui/menu';
import { HiSortAscending } from 'react-icons/hi';
import {
  PaginationItems,
  PaginationNextTrigger,
  PaginationPrevTrigger,
  PaginationRoot,
} from '@/components/ui/pagination';
import { getBudgets } from './routes';
import { CreateBudgetForm, DeleteBudget } from './createDeleteForm';
import { BudgetStatus } from './statusAndDetails';
import { categoryIcons, formattedDate } from '../utils';

const BudgetList = () => {
  const router = useRouter();
  const [budgets, setBudgets] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [orderByField, setOrderByField] = useState('date');
  const [orderBy, setOrderBy] = useState('desc');
  const [page, setPage] = useState(1);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [selection, setSelection] = useState([]);
  const [updateData, setUpdateData] = useState({});

  const hasSelection = selection.length > 0;
  const indeterminate = hasSelection && selection.length < budgets.length;

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!localStorage.getItem('accessToken')) {
      router.push('/login');
    }
  }, [router]);

  // Fetch budgets
  const fetchBudgets = async () => {
    try {
      const result = await getBudgets();
      if (result.data[1] === 200 && result.data[0].status === 'success') {
        setBudgets(result.data[0].data || []);
      } else {
        console.log('Error fetching budgets:', result.data[0].message);
      }
    } catch (error) {
      console.error('Error fetching budgets:', error);
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  // Filter data whenever budgets or filters change
  useEffect(() => {
    let filtered = budgets;

    // Search Filter
    if (searchTerm) {
      filtered = filtered.filter((item) =>
        item.transaction_type_category
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      );
    }

    // Order By
    if (orderByField && orderBy) {
      filtered = filtered.sort((item1, item2) => {
        if (orderByField == 'amount') {
          if (orderBy === 'asc') {
            return item2.amount - item1.amount;
          } else {
            return item1.amount - item2.amount;
          }
        } else if (orderByField == 'category') {
          if (orderBy === 'asc') {
            return item2.transaction_type_category.localeCompare(
              item1.transaction_type_category
            );
          } else {
            return item1.transaction_type_category.localeCompare(
              item2.transaction_type_category
            );
          }
        }
      });
    }

    setFilteredData(filtered);
  }, [budgets, searchTerm, startDate, endDate, orderByField, orderBy]);

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleDateRange = (date) => {
    const [start, end] = date;
    setStartDate(start);
    setEndDate(end);
  };

  const handlePage = (event) => {
    setPage(event.page);
  };

  // Pagination constants
  const pageSize = 10;
  const startRange = (page - 1) * pageSize;
  const endRange = startRange + pageSize;

  // Budget datas and selection
  const rows = filteredData.slice(startRange, endRange).map((budget) => (
    <Table.Row
      key={budget.id}
      data-selected={selection.includes(budget.id) ? '' : undefined}
    >
      <Table.Cell>
        <Checkbox
          top="1"
          aria-label="Select row"
          onCheckedChange={(changes) => {
            setSelection((prev) =>
              changes.checked
                ? [...prev, budget.id]
                : selection.filter((id) => id !== budget.id)
            );
            setUpdateData({
              id: budget.id,
              amount: budget.amount,
              transaction_type_category: budget.transaction_type_category,
              date: budget.start_date,
            });
          }}
        />
      </Table.Cell>
      <Table.Cell>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {categoryIcons.get(budget.transaction_type_category) || null}
          <span style={{ marginLeft: '10px' }}>
            {budget.transaction_type_category}
          </span>
        </div>
      </Table.Cell>
      <Table.Cell>{budget.transaction_type_subcategory}</Table.Cell>
      <Table.Cell>{budget.amount}</Table.Cell>
      <Table.Cell>
        {formattedDate(budget.start_date)} - {formattedDate(budget.end_date)}
      </Table.Cell>
      {/* <Table.Cell>
        <BudgetStatus id={budget.id} />
      </Table.Cell> */}
    </Table.Row>
  ));

  return (
    <Box maxW="750px" mx="auto">
      <Flex justify="space-between">
        {/* Create */}
        <Box p="4" bg="gray.50">
          <CreateBudgetForm fetchBudgets={fetchBudgets} />
        </Box>

        {/* Filters */}
        <Box p="4" bg="gray.50">
          <InputGroup startElement={<LuSearch />}>
            <Input
              placeholder="Search by Category"
              value={searchTerm}
              onChange={handleSearch}
              width="280px"
            />
          </InputGroup>

          {/* Order */}
          <MenuRoot>
            <MenuTrigger asChild>
              <IconButton aria-label="Sort" variant="plain">
                <HiSortAscending />
              </IconButton>
            </MenuTrigger>
            <MenuContent minW="8rem">
              <MenuRadioItemGroup
                value={orderByField}
                onValueChange={(e) => setOrderByField(e.value)}
              >
                <MenuRadioItem value="category">Category</MenuRadioItem>
                <MenuRadioItem value="amount">Amount</MenuRadioItem>
              </MenuRadioItemGroup>
              <MenuSeparator />
              <MenuRadioItemGroup
                value={orderBy}
                onValueChange={(e) => setOrderBy(e.value)}
              >
                <MenuRadioItem value="asc">Ascending</MenuRadioItem>
                <MenuRadioItem value="desc">Descending</MenuRadioItem>
              </MenuRadioItemGroup>
            </MenuContent>
          </MenuRoot>
        </Box>
      </Flex>

      {/* Budget Table */}
      <Table.Root size="sm">
        <Table.Header>
          <Table.Row bg="bg.subtle">
            <Table.ColumnHeader></Table.ColumnHeader>
            <Table.ColumnHeader>Category</Table.ColumnHeader>
            <Table.ColumnHeader>Sub Category</Table.ColumnHeader>
            <Table.ColumnHeader>Amount</Table.ColumnHeader>
            <Table.ColumnHeader>Date Range</Table.ColumnHeader>
            {/* <Table.ColumnHeader>Status</Table.ColumnHeader> */}
          </Table.Row>
        </Table.Header>
        <Table.Body>{rows}</Table.Body>
      </Table.Root>

      <ActionBarRoot open={hasSelection}>
        <ActionBarContent>
          <ActionBarSelectionTrigger>
            {selection.length} selected
          </ActionBarSelectionTrigger>
          <ActionBarSeparator />

          {/* Status */}
          <BudgetStatus id={selection[0]} />

          {/* Edit */}
          <DialogRoot key="" placement="top" motionPreset="slide-in-bottom">
            <DialogTrigger asChild>
              <Button variant="surface" colorPalette="green" size="sm">
                <FiEdit />
                Edit
              </Button>
            </DialogTrigger>
            {/* <UpdateTransactionForm
                data={updateData}
                incomeCategories={incomeCategories}
                expenseCategories={expenseCategories}
              /> */}
          </DialogRoot>

          <DialogRoot
            placement="center"
            open={openDeleteDialog}
            onOpenChange={setOpenDeleteDialog}
          >
            <DialogTrigger asChild>
              <Button variant="surface" colorPalette="red" size="sm">
                <LuTrash2 />
                Delete
              </Button>
            </DialogTrigger>
            <DeleteBudget
              ids={selection}
              fetchBudgets={fetchBudgets}
              setOpenDeleteDialog={setOpenDeleteDialog}
            />
          </DialogRoot>
        </ActionBarContent>
      </ActionBarRoot>

      {/* Pagination */}
      <Center>
        <PaginationRoot
          page={page}
          count={filteredData.length}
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
    </Box>
  );
};

export default BudgetList;
