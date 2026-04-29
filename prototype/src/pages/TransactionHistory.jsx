import { useState, useMemo } from 'react'
import { X } from 'lucide-react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input, Label } from '@/components/ui/input'
import { accounts, transactions } from '@/lib/mockData'
import CategoryIcon from '@/components/ui/CategoryIcon'
import { formatCurrency, formatDate } from '@/lib/utils'

function groupByDate(txns) {
  const groups = {}
  txns.forEach(txn => {
    if (!groups[txn.date]) groups[txn.date] = []
    groups[txn.date].push(txn)
  })
  return Object.entries(groups).sort((a, b) => new Date(b[0]) - new Date(a[0]))
}

function dateLabel(dateStr) {
  const today = '2026-04-29'
  const yesterday = '2026-04-28'
  if (dateStr === today) return 'Today'
  if (dateStr === yesterday) return 'Yesterday'
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
}

function getAccountName(accountId) {
  const acc = accounts.find(a => a.id === accountId)
  return acc ? acc.nickname : accountId
}

function TransactionDrawer({ txn, onClose }) {
  const [note, setNote] = useState('')
  const account = accounts.find(a => a.id === txn.accountId)

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-40" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Transaction details"
        className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 z-50 flex flex-col shadow-xl"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-800">
          <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Transaction Details</h2>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close">
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 flex-shrink-0">
                <CategoryIcon category={txn.category} className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{txn.merchant}</p>
                <Badge variant="secondary">{txn.category}</Badge>
              </div>
            </div>
            <p className={`text-3xl font-bold mt-3 ${txn.amount > 0 ? 'text-gray-900 dark:text-gray-100' : 'text-gray-700 dark:text-gray-300'}`}>
              {txn.amount > 0 ? '+' : ''}{formatCurrency(txn.amount)}
            </p>
          </div>

          <div className="space-y-3 border-t border-gray-200 dark:border-gray-800 pt-4">
            {[
              { label: 'Date Posted', value: formatDate(txn.date) },
              { label: 'Category', value: txn.category },
              { label: 'Reference', value: `TXN-${txn.date.replace(/-/g, '')}-${txn.id.replace('t', '').padStart(3, '0')}` },
              { label: 'Account', value: account?.nickname || 'Unknown' },
              { label: 'Account Number', value: account?.accountNumber || '' },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between gap-4">
                <span className="text-sm text-gray-500 dark:text-gray-400">{item.label}</span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100 text-right">{item.value}</span>
              </div>
            ))}
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-gray-500 dark:text-gray-400">Status</span>
              <Badge variant={txn.status === 'pending' ? 'outline' : 'secondary'}>
                {txn.status === 'posted' ? 'Posted' : 'Pending'}
              </Badge>
            </div>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-800 pt-4">
            <div className="space-y-1.5">
              <Label htmlFor="hist-note">Add a note</Label>
              <textarea
                id="hist-note"
                rows={3}
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder="e.g. Business expense, split with James..."
                className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 resize-none"
              />
            </div>
          </div>
        </div>

        {txn.status === 'posted' && (
          <div className="p-5 border-t border-gray-200 dark:border-gray-800">
            <Button variant="outline" className="w-full border-red-300 text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950">
              Dispute this transaction
            </Button>
          </div>
        )}
      </div>
    </>
  )
}

export default function TransactionHistory() {
  const [selectedAccount, setSelectedAccount] = useState('all')
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState('all')
  const [selectedTxn, setSelectedTxn] = useState(null)

  const filtered = useMemo(() => {
    return transactions.filter(txn => {
      const matchesAccount = selectedAccount === 'all' || txn.accountId === selectedAccount
      const matchesTab =
        activeTab === 'all' ||
        (activeTab === 'deposits' && txn.amount > 0) ||
        (activeTab === 'withdrawals' && txn.amount < 0 && txn.type !== 'transfer') ||
        (activeTab === 'transfers' && txn.type === 'transfer')
      const matchesSearch = txn.merchant.toLowerCase().includes(search.toLowerCase())
      return matchesAccount && matchesTab && matchesSearch
    })
  }, [selectedAccount, activeTab, search])

  const grouped = groupByDate(filtered)

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'deposits', label: 'Deposits' },
    { id: 'withdrawals', label: 'Withdrawals' },
    { id: 'transfers', label: 'Transfers' },
  ]

  const activeFilters = [
    selectedAccount !== 'all' && { id: 'account', label: getAccountName(selectedAccount), clear: () => setSelectedAccount('all') },
    activeTab !== 'all' && { id: 'tab', label: tabs.find(t => t.id === activeTab)?.label, clear: () => setActiveTab('all') },
    search && { id: 'search', label: `"${search}"`, clear: () => setSearch('') },
  ].filter(Boolean)

  return (
    <Layout title="Transaction History">
      <div className="max-w-3xl mx-auto space-y-4">
        {/* Account selector + search */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-shrink-0">
            <label htmlFor="account-select" className="sr-only">Select account</label>
            <select
              id="account-select"
              value={selectedAccount}
              onChange={e => setSelectedAccount(e.target.value)}
              className="h-9 rounded-md border border-gray-300 bg-white px-3 py-1 text-sm text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
            >
              <option value="all">All Accounts</option>
              {accounts.map(acc => (
                <option key={acc.id} value={acc.id}>{acc.nickname}</option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label htmlFor="hist-search" className="sr-only">Search transactions</label>
            <Input
              id="hist-search"
              type="search"
              placeholder="Search by merchant name..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Filter row */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-md overflow-hidden">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-400 ${
                  activeTab === tab.id
                    ? 'bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900'
                    : 'text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">Last 30 days ▾</Button>
            <Button variant="outline" size="sm">Export</Button>
          </div>
        </div>

        {/* Active filter chips */}
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {activeFilters.map(filter => (
              <button
                key={filter.id}
                onClick={filter.clear}
                className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
              >
                {filter.label}
                <X className="h-3 w-3" />
              </button>
            ))}
            <button
              onClick={() => { setSearch(''); setActiveTab('all'); setSelectedAccount('all') }}
              className="text-xs text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 rounded"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Transaction list */}
        <Card>
          <CardContent className="pt-4 pb-4">
            {grouped.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-1">No transactions found</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">No transactions match your search</p>
                <Button variant="outline" size="sm" onClick={() => { setSearch(''); setActiveTab('all'); setSelectedAccount('all') }}>
                  Clear filters
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {grouped.map(([date, txns]) => (
                  <div key={date}>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500 mb-2 px-2">
                      {dateLabel(date)}
                    </p>
                    <div className="space-y-0.5">
                      {txns.map(txn => (
                        <button
                          key={txn.id}
                          onClick={() => setSelectedTxn(txn)}
                          className="flex w-full items-center gap-3 rounded-md px-2 py-2.5 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
                        >
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 flex-shrink-0">
                            <CategoryIcon category={txn.category} />
                          </span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{txn.merchant}</p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <Badge variant="secondary" className="text-xs">{txn.category}</Badge>
                              <span className="text-xs text-gray-400 dark:text-gray-500 hidden sm:block">
                                {getAccountName(txn.accountId)}
                              </span>
                            </div>
                          </div>
                          <span
                            className={`text-sm flex-shrink-0 ${
                              txn.amount > 0 ? 'font-semibold text-gray-900 dark:text-gray-100' : 'text-gray-600 dark:text-gray-400'
                            }`}
                          >
                            {txn.amount > 0 ? '+' : ''}{formatCurrency(txn.amount)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {selectedTxn && (
        <TransactionDrawer txn={selectedTxn} onClose={() => setSelectedTxn(null)} />
      )}
    </Layout>
  )
}
