import moment from 'moment';

/**
 * Formats a date using the Moment.js library with a normal, readable default.
 * @param {string | Date} date - The date to format.
 * @param {string} [formatString='MMMM D, YYYY'] - The desired date format.
 * @returns {string} The formatted date string, or an empty string if the date is invalid.
 */
export const formatDate = (date, formatString = 'YYYY-MM-DD') => {
  const momentDate = moment(date);

  if (!momentDate.isValid()) {
    return '';
  }

  return momentDate.format(formatString);
};
