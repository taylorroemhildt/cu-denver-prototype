export const currentUser = {
  id: 'u1',
  firstName: 'Sarah',
  lastName: 'Martinez',
  email: 'sarah.martinez@email.com',
  phone: '(303) 555-0142',
  memberSince: '2018-03-15',
  address: '1847 Maple Street, Denver, CO 80203',
}

export const accounts = [
  {
    id: 'acc1',
    type: 'Checking',
    nickname: 'Everyday Checking',
    lastFour: '4821',
    balance: 3847.52,
    available: 3647.52,
    accountNumber: '****4821',
    routingNumber: '307070021',
    openedDate: '2018-03-15',
    interestRate: null,
  },
  {
    id: 'acc2',
    type: 'Savings',
    nickname: 'Primary Savings',
    lastFour: '9034',
    balance: 12450.00,
    available: 12450.00,
    accountNumber: '****9034',
    routingNumber: '307070021',
    openedDate: '2018-03-15',
    interestRate: 2.01,
  },
]

export const transactions = [
  { id: 't1', accountId: 'acc1', date: '2026-04-29', merchant: 'Whole Foods Market', category: 'Groceries', amount: -87.34, type: 'debit', status: 'posted' },
  { id: 't2', accountId: 'acc1', date: '2026-04-29', merchant: 'Transfer to Savings', category: 'Transfer', amount: -200.00, type: 'transfer', status: 'posted' },
  { id: 't3', accountId: 'acc1', date: '2026-04-28', merchant: 'Direct Deposit — Praxent LLC', category: 'Income', amount: 2840.00, type: 'credit', status: 'posted' },
  { id: 't4', accountId: 'acc1', date: '2026-04-28', merchant: 'Shell Gas Station', category: 'Gas', amount: -54.20, type: 'debit', status: 'posted' },
  { id: 't5', accountId: 'acc1', date: '2026-04-27', merchant: 'Netflix', category: 'Subscriptions', amount: -15.99, type: 'debit', status: 'posted' },
  { id: 't6', accountId: 'acc1', date: '2026-04-27', merchant: "Snooze A.M. Eatery", category: 'Dining', amount: -34.50, type: 'debit', status: 'posted' },
  { id: 't7', accountId: 'acc1', date: '2026-04-26', merchant: 'Denver Water', category: 'Utilities', amount: -68.00, type: 'debit', status: 'posted' },
  { id: 't8', accountId: 'acc1', date: '2026-04-25', merchant: 'Amazon', category: 'Shopping', amount: -124.99, type: 'debit', status: 'posted' },
  { id: 't9', accountId: 'acc1', date: '2026-04-24', merchant: 'Spotify', category: 'Subscriptions', amount: -9.99, type: 'debit', status: 'posted' },
  { id: 't10', accountId: 'acc1', date: '2026-04-24', merchant: 'Mile High Yoga', category: 'Health & Fitness', amount: -85.00, type: 'debit', status: 'posted' },
  { id: 't11', accountId: 'acc1', date: '2026-04-23', merchant: 'King Soopers', category: 'Groceries', amount: -63.41, type: 'debit', status: 'posted' },
  { id: 't12', accountId: 'acc1', date: '2026-04-22', merchant: 'ATM Withdrawal', category: 'Cash', amount: -100.00, type: 'debit', status: 'posted' },
  { id: 't13', accountId: 'acc2', date: '2026-04-29', merchant: 'Transfer from Checking', category: 'Transfer', amount: 200.00, type: 'transfer', status: 'posted' },
  { id: 't14', accountId: 'acc2', date: '2026-04-15', merchant: 'Interest Payment', category: 'Interest', amount: 20.89, type: 'credit', status: 'posted' },
  { id: 't15', accountId: 'acc2', date: '2026-04-01', merchant: 'Transfer from Checking', category: 'Transfer', amount: 500.00, type: 'transfer', status: 'posted' },
]

export const recentRecipients = [
  { id: 'r1', name: 'James Martinez', bank: 'Chase', lastFour: '7823' },
  { id: 'r2', name: 'Elena Rodriguez', bank: 'Wells Fargo', lastFour: '3341' },
  { id: 'r3', name: 'Primary Savings ****9034', bank: 'CU Denver', lastFour: '9034', internal: true },
]

