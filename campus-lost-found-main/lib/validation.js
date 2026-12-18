const VALID_CATEGORIES = [
  'Electronics',
  'Documents',
  'Clothing',
  'Accessories',
  'School Supplies',
  'Others',
];

const VALID_REPORT_TYPES = ['Lost', 'Found'];

function validateReportInput(data = {}) {
  const errors = [];

  const itemName = typeof data.item_name === 'string' ? data.item_name.trim() : '';
  const description = typeof data.description === 'string' ? data.description.trim() : '';
  const category = typeof data.category === 'string' ? data.category.trim() : '';
  const location = typeof data.location === 'string' ? data.location.trim() : '';
  const dateLostOrFound = typeof data.date_lost_or_found === 'string' ? data.date_lost_or_found.trim() : '';
  const reportType = typeof data.report_type === 'string' ? data.report_type.trim() : '';

  if (!itemName) {
    errors.push('Item name is required.');
  } else if (itemName.length > 150) {
    errors.push('Item name must not exceed 150 characters.');
  }

  if (!description) {
    errors.push('Description is required.');
  }

  if (!VALID_CATEGORIES.includes(category)) {
    errors.push('Please select a valid category.');
  }

  if (!location) {
    errors.push('Location is required.');
  } else if (location.length > 150) {
    errors.push('Location must not exceed 150 characters.');
  }

  if (!dateLostOrFound) {
    errors.push('Date lost or found is required.');
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(dateLostOrFound) || Number.isNaN(Date.parse(dateLostOrFound))) {
    errors.push('Please provide a valid date.');
  }

  if (!VALID_REPORT_TYPES.includes(reportType)) {
    errors.push('Please select a valid report type (Lost or Found).');
  }

  return {
    valid: errors.length === 0,
    errors,
    cleaned: {
      item_name: itemName,
      description,
      category,
      location,
      date_lost_or_found: dateLostOrFound,
      report_type: reportType,
    },
  };
}

module.exports = {
  VALID_CATEGORIES,
  VALID_REPORT_TYPES,
  validateReportInput,
};