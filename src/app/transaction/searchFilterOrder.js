'use client';

import { useState, useId } from 'react';
import {
  Input,
  Stack,
  HStack,
  Button,
  Icon,
  IconButton,
  FormatNumber,
  Flex,
  Group,
  InputAddon,
} from '@chakra-ui/react';
import { LuSearch, LuWallet, LuGroup } from 'react-icons/lu';
import { GrPowerReset } from 'react-icons/gr';
import {
  DialogRoot,
  DialogTrigger,
  DialogContent,
  DialogBody,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogActionTrigger,
} from '@/components/ui/dialog';
import {
  RadioCardItem,
  RadioCardLabel,
  RadioCardRoot,
} from '@/components/ui/radio-card';
import { Slider } from '@/components/ui/slider';
import { GiPayMoney, GiReceiveMoney } from 'react-icons/gi';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import 'react-datepicker/dist/react-datepicker-cssmodules.css';
import {
  MenuContent,
  MenuRadioItem,
  MenuRadioItemGroup,
  MenuRoot,
  MenuTrigger,
} from '@/components/ui/menu';
import { Switch } from '@/components/ui/switch';
import { Select } from 'chakra-react-select';
import { BiFilterAlt, BiSortAlt2 } from 'react-icons/bi';
import { HiCheck, HiX } from 'react-icons/hi';
import { useContextProvider } from '../context/contextProvider';
import { Tooltip } from '@/components/ui/tooltip';

export const Search = ({ fetchTransactions, searchTerm, setSearchTerm }) => {
  const [Loading, setLoading] = useState(false);

  const handleSearch = async (event) => {
    setSearchTerm(event.target.value);
    setLoading(!Loading);
    await fetchTransactions();
    setLoading(Loading);
  };

  return (
    <HStack>
      <Group attached>
        <InputAddon>
          <LuSearch />
        </InputAddon>
        <Input
          placeholder="category, subcategory, description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          width="400px"
        />
        <Button
          onClick={handleSearch}
          loading={Loading}
          variant="solid"
          colorPalette="purple"
          width="80px"
        >
          Search
        </Button>
      </Group>
    </HStack>
  );
};

export const Filter = ({
  fetchTransactions,
  checkTransactionType,
  setCheckTransactionType,
  selectedIncomeCategory,
  setSelectedIncomeCategory,
  selectedExpenseCategory,
  setSelectedExpenseCategory,
  selectedExpenseSubCategory,
  setSelectedExpenseSubCategory,
  amountRange,
  setAmountRange,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
}) => {
  const [showSubCategories, setShowSubCategories] = useState([]);
  const [isSwitchChecked, setIsSwitchChecked] = useState(false);
  const [Loading, setLoading] = useState(false);

  const { categories, subCategories } = useContextProvider();

  const handleDateRange = (dates) => {
    const [start, end] = dates;
    setStartDate(start);
    setEndDate(end);
  };

  const handleSelectedExpenseCategory = (selectedOptions) => {
    const values = selectedOptions.map((option) => option.value);
    setSelectedExpenseCategory(values);

    // Collect all the selected categories subcategories
    const newSubCategories = selectedOptions
      .map((option) => subCategories.expenseSubCategories[option.value])
      .flat(); // Flatten the array since expenseSubCategories are object of arrays

    /* Update showSubCategories with the new set of selected subcategories, 
      avoiding duplicates */
    setShowSubCategories((prevSubCategories) => {
      const selectedSubCategories = [
        ...prevSubCategories.filter((existingSubCategory) =>
          selectedOptions.some((option) =>
            subCategories.expenseSubCategories[option.value].some(
              (newSubCategory) =>
                existingSubCategory.value === newSubCategory.value
            )
          )
        ),
        ...newSubCategories.filter(
          (newSubCategory) =>
            !prevSubCategories.some(
              (existingSubCategory) =>
                existingSubCategory.value === newSubCategory.value
            )
        ),
      ];
      return selectedSubCategories;
    });
  };

  const handleSetIsSwitchChecked = (event) => {
    setIsSwitchChecked(event.checked);
  };

  const handleFilter = async () => {
    setLoading(!Loading);
    await fetchTransactions();
    setLoading(Loading);
  };

  const handleResetFilterPanel = () => {
    setCheckTransactionType(0);
    setSelectedIncomeCategory([]);
    setSelectedExpenseCategory([]);
    setSelectedExpenseSubCategory([]);
    setShowSubCategories([]);
    setIsSwitchChecked(false);
    setAmountRange([]);
    setStartDate(null);
    setEndDate(null);
  };

  return (
    <HStack>
      <DialogRoot onOpenChange={handleResetFilterPanel}>
        <Tooltip positioning={{ placement: 'top' }} content="Filter">
          <DialogTrigger asChild>
            <IconButton aria-label="Filter" variant="plain" width="80px">
              <BiFilterAlt />
            </IconButton>
          </DialogTrigger>
        </Tooltip>
        <DialogContent width="450px">
          <DialogHeader>
            <Flex align="center" justify="space-between">
              <DialogTitle>Filter</DialogTitle>
              <IconButton
                onClick={handleResetFilterPanel}
                aria-label="Reset Filter"
                variant="plain"
              >
                <GrPowerReset />
              </IconButton>
            </Flex>
          </DialogHeader>
          <DialogBody>
            <Stack gap="6" spacing="2" align="flex-center" maxW="md" mx="auto">
              <RadioCardRoot
                orientation="horizontal"
                align="center"
                justify="center"
                maxW="lg"
                colorPalette="purple"
                value={checkTransactionType}
                onValueChange={(e) => setCheckTransactionType(e.value)}
              >
                <RadioCardLabel>Transaction Type</RadioCardLabel>
                <HStack>
                  <RadioCardItem
                    label="All"
                    icon={
                      <Icon fontSize="2xl">
                        <LuWallet />
                      </Icon>
                    }
                    value={0}
                    width="100px"
                  />
                  <RadioCardItem
                    label="Income"
                    icon={
                      <Icon fontSize="2xl">
                        <GiReceiveMoney />
                      </Icon>
                    }
                    value={1}
                    width="100px"
                  />
                  <RadioCardItem
                    label="Expense"
                    icon={
                      <Icon fontSize="2xl">
                        <GiPayMoney />
                      </Icon>
                    }
                    value={2}
                    width="100px"
                  />
                </HStack>
              </RadioCardRoot>

              <Flex gap={2}>
                {/* 
                  if Type=ALL then both Income and Expense Category dropdown will come.
                  if Type=Income then only Income Category dropdown will come.
                  if Type=Expense then only Expense Category dropdown will come.
                */}
                {checkTransactionType === 1 && (
                  <Select
                    options={categories.incomeCategories}
                    selected={selectedIncomeCategory}
                    onChange={(selectedOptions) => {
                      const values = selectedOptions.map(
                        (option) => option.value
                      );
                      setSelectedIncomeCategory(values);
                    }}
                    placeholder="Category"
                    isMulti
                  />
                )}
                {checkTransactionType === 2 && (
                  <Select
                    options={categories.expenseCategories}
                    selected={selectedExpenseCategory}
                    onChange={handleSelectedExpenseCategory}
                    placeholder="Category"
                    isMulti
                  />
                )}
                {/*
                  if Switch is on then Expense subcategory dropdown will come,
                      based on Expense category select their subcategories will
                      append in the dropdown list, and by removing category
                      their corresponding subcategory will also removed.
                */}
                {isSwitchChecked && checkTransactionType === 2 && (
                  <Select
                    options={showSubCategories}
                    selected={selectedExpenseSubCategory}
                    onChange={(selectedOptions) => {
                      const values = selectedOptions.map(
                        (option) => option.value
                      );
                      setSelectedExpenseSubCategory(values);
                    }}
                    placeholder="Sub Category"
                    isMulti
                  />
                )}
              </Flex>
              {checkTransactionType === 2 && (
                <Switch
                  colorPalette="purple"
                  size="lg"
                  thumbLabel={{ on: <HiCheck />, off: <HiX /> }}
                  checked={isSwitchChecked}
                  onCheckedChange={handleSetIsSwitchChecked}
                >
                  Sub Category
                </Switch>
              )}

              <Slider
                label={
                  amountRange[0] === undefined &&
                  amountRange[1] === undefined ? (
                    'Amount [Min - Max]'
                  ) : (
                    <>
                      {'Amount ['}
                      <FormatNumber
                        value={amountRange[0]}
                        style="currency"
                        currency="INR"
                      />{' '}
                      -
                      <FormatNumber
                        value={amountRange[1]}
                        style="currency"
                        currency="INR"
                      />
                      {']'}
                    </>
                  )
                }
                width="280px"
                colorPalette="purple"
                min={100}
                max={10000}
                step={1}
                defaultValue={[500, 1000]}
                onValueChange={(e) => setAmountRange(e.value)}
              />
              <DatePicker
                showIcon
                placeholderText="Date [Start - End]"
                onChange={handleDateRange}
                startDate={startDate}
                endDate={endDate}
                selectsRange
                showMonthDropdown
                showYearDropdown
                yearDropdownItemNumber={5}
                isClearable
                width="250px"
              />
            </Stack>
          </DialogBody>
          <DialogFooter>
            <DialogActionTrigger asChild>
              <Button variant="outline">Cancel</Button>
            </DialogActionTrigger>
            <DialogActionTrigger asChild>
              <Button
                onClick={handleFilter}
                loading={Loading}
                colorPalette="purple"
              >
                Apply
              </Button>
            </DialogActionTrigger>
          </DialogFooter>
        </DialogContent>
      </DialogRoot>
    </HStack>
  );
};

export const Order = ({ fetchTransactions, orderBy, setOrderBy }) => {
  const triggerId = useId();

  const handleOrderBy = async () => {
    await fetchTransactions();
  };

  return (
    <HStack>
      <MenuRoot ids={{ trigger: triggerId }} onExitComplete={handleOrderBy}>
        <Tooltip
          ids={{ trigger: triggerId }}
          positioning={{ placement: 'top' }}
          content="Order"
        >
          <MenuTrigger asChild>
            <IconButton aria-label="Sort" variant="plain">
              <BiSortAlt2 />
            </IconButton>
          </MenuTrigger>
        </Tooltip>
        <MenuContent minW="8rem">
          <MenuRadioItemGroup
            value={orderBy}
            onValueChange={(e) => setOrderBy(e.value)}
          >
            <MenuRadioItem value="amount">
              Amount(Highest - Lowest)
            </MenuRadioItem>
            <MenuRadioItem value="date">Date(Newest - Oldest)</MenuRadioItem>
          </MenuRadioItemGroup>
        </MenuContent>
      </MenuRoot>
    </HStack>
  );
};

export const GroupView = ({ fetchTransactions, groupBy, setGroupBy }) => {
  const triggerId = useId();

  const handleGroupBy = async () => {
    await fetchTransactions();
  };

  return (
    <HStack>
      <MenuRoot ids={{ trigger: triggerId }} onExitComplete={handleGroupBy}>
        <Tooltip
          ids={{ trigger: triggerId }}
          positioning={{ placement: 'top' }}
          content="Group View"
        >
          <MenuTrigger asChild>
            <IconButton aria-label="Sort" variant="plain">
              <LuGroup />
            </IconButton>
          </MenuTrigger>
        </Tooltip>
        <MenuContent minW="8rem">
          <MenuRadioItemGroup
            value={groupBy}
            onValueChange={(e) => setGroupBy(e.value)}
          >
            <MenuRadioItem value="transaction_type">Type</MenuRadioItem>
            <MenuRadioItem value="transaction_type_category">
              Category
            </MenuRadioItem>
            <MenuRadioItem value="transaction_type_subcategory">
              Sub Category
            </MenuRadioItem>
          </MenuRadioItemGroup>
        </MenuContent>
      </MenuRoot>
    </HStack>
  );
};
