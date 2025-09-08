import {
  MdEmojiTransportation,
  MdCastForEducation,
  MdRestaurant,
  MdHealthAndSafety,
} from 'react-icons/md';
import { RiShoppingBag2Line } from 'react-icons/ri';
import { GiReceiveMoney, GiFilmProjector } from 'react-icons/gi';
import { LuShoppingBasket } from 'react-icons/lu';
import { FaTools } from 'react-icons/fa';
import { TbCreditCardRefund } from 'react-icons/tb';

export const categoryIcons = new Map([
  ['Interest', <GiReceiveMoney />],
  ['Refund', <TbCreditCardRefund />],
  ['Transportation', <MdEmojiTransportation />],
  ['Shopping', <RiShoppingBag2Line />],
  ['Groceries', <LuShoppingBasket />],
  ['Entertainment', <GiFilmProjector />],
  ['Education', <MdCastForEducation />],
  ['Dining Out', <MdRestaurant />],
  ['Utilities', <FaTools />],
  ['Healthcare', <MdHealthAndSafety />],
]);

export const capitalizeFirstChar = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const formattedDateTime = (dateStr) => {
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric', // Day as a number
    month: 'short', // Full month name
    year: 'numeric',
    hour: 'numeric', // Hour
    minute: 'numeric', // Minute
    hour12: true, // 12-hour clock
  }).format(date);
};

export const formattedDate = (dateStr) => {
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric', // Day as a number
    month: 'short', // Full month name
    year: 'numeric',
  }).format(date);
};

export const months = [
  { label: 'January', value: 'January' },
  { label: 'February', value: 'February' },
  { label: 'March', value: 'March' },
  { label: 'April', value: 'April' },
  { label: 'May', value: 'May' },
  { label: 'June', value: 'June' },
  { label: 'July', value: 'July' },
  { label: 'August', value: 'August' },
  { label: 'September', value: 'September' },
  { label: 'October', value: 'October' },
  { label: 'November', value: 'November' },
  { label: 'December', value: 'December' },
];

export const monthsIndexed = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const monthsAbbreviated = [
  'jan',
  'feb',
  'mar',
  'apr',
  'may',
  'jun',
  'jul',
  'aug',
  'sep',
  'oct',
  'nov',
  'dec',
];

export const periods = [
  { label: 'Weekly', value: 'Weekly' },
  { label: 'Monthly', value: 'Monthly' },
  { label: 'Quarterly', value: 'Quarterly' },
  { label: 'Yearly', value: 'Yearly' },
];

export const getOrdinalSuffix = (day) => {
  if (day > 3 && day < 21) return `${day}th`; // special case for 11th, 12th, 13th
  switch (day % 10) {
    case 1:
      return `${day}st`;
    case 2:
      return `${day}nd`;
    case 3:
      return `${day}rd`;
    default:
      return `${day}th`;
  }
};

export const getOrdinalDate = (dateStr) => {
  const date = new Date(dateStr);
  const day = date.getDate();
  const month = monthsAbbreviated[date.getMonth()];
  const ordinalDate = getOrdinalSuffix(day) + ' ' + month;
  return ordinalDate;
};

export const colors = [
  '#0088FE', // Blue
  '#00C49F', // Teal
  '#FFBB28', // Yellow
  '#FF8042', // Orange
  '#FF4C4C', // Red
  '#8A2BE2', // BlueViolet
  '#A52A2A', // Brown
  '#5F9EA0', // CadetBlue
  '#D2691E', // Chocolate
  '#FF6347', // Tomato
  '#2E8B57', // SeaGreen
];
