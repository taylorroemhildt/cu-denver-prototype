import { useState, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, X, ArrowLeftRight, Camera, FileText, CreditCard } from 'lucide-react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input, Label } from '@/components/ui/input'
import { accounts, transactions } from '@/lib/mockData'
import CategoryIcon from '@/components/ui/CategoryIcon'
import { formatCurrency, formatDate } from '@/lib/utils'

function groupByDate(txns) {
  const groups = {}
  txns.forEach(txn => {
    const d = txn.date
    if (!groups[d]) groups[d] = []
    groups[d].push(txn)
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

function TransactionDrawer({ txn, account, onClose }) {
  const [note, setNote] = useState('')

  if (!txn) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={onClose}
        aria-hidden="true"
      />
      {/* Drawer */}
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
          {/* Header */}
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

          {/* Details */}
          <div className="space-y-3 border-t border-gray-200 dark:border-gray-800 pt-4">
            <DetailRow label="Date Posted" value={formatDate(txn.date)} />
            <DetailRow label="Status">
              <Badge variant={txn.status === 'pending' ? 'outline' : 'secondary'}>
                {txn.status === 'posted' ? 'Posted' : 'Pending'}
              </Badge>
            </DetailRow>
            <DetailRow label="Category" value={txn.category} />
            <DetailRow label="Reference" value={`TXN-${txn.date.replace(/-/g, '')}-${txn.id.replace('t', '').padStart(3, '0')}`} />
            <DetailRow label="Account" value={account?.nickname || 'Unknown'} />
            <DetailRow label="Account Number" value={account?.accountNumber || ''} />
          </div>

          {/* Add a note */}
          <div className="border-t border-gray-200 dark:border-gray-800 pt-4">
            <div className="space-y-1.5">
              <Label htmlFor="txn-note">Add a note</Label>
              <textarea
                id="txn-note"
                rows={3}
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder="e.g. Business expense, split with James..."
                className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 resize-none"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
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

function DetailRow({ label, value, children }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-gray-500 dark:text-gray-400 flex-shrink-0">{label}</span>
      {children || <span className="text-sm font-medium text-gray-900 dark:text-gray-100 text-right">{value}</span>}
    </div>
  )
}

export default function AccountDetail() {
  const { accountId } = useParams()
  const navigate = useNavigate()
  const account = accounts.find(a => a.id === accountId)

  const [balanceHidden, setBalanceHidden] = useState(false)
  const [accountNumRevealed, setAccountNumRevealed] = useState(false)
  const [activeTab, setActiveTab] = useState('all')
  const [search, setSearch] = useState('')
  const [selectedTxn, setSelectedTxn] = useState(null)

  const accountTxns = transactions.filter(t => t.accountId === accountId)

  const filtered = useMemo(() => {
    return accountTxns.filter(txn => {
      const matchesTab =
        activeTab === 'all' ||
        (activeTab === 'deposits' && txn.amount > 0) ||
        (activeTab === 'withdrawals' && txn.amount < 0 && txn.type !== 'transfer') ||
        (activeTab === 'transfers' && txn.type === 'transfer')
      const matchesSearch = txn.merchant.toLowerCase().includes(search.toLowerCase())
      return matchesTab && matchesSearch
    })
  }, [accountTxns, activeTab, search])

  const grouped = groupByDate(filtered)

  if (!account) {
    return (
      <Layout title="Account Not Found">
        <p className="text-gray-500">This account could not be found.</p>
      </Layout>
    )
  }

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'deposits', label: 'Deposits' },
    { id: 'withdrawals', label: 'Withdrawals' },
    { id: 'transfers', label: 'Transfers' },
  ]

  return (
    <Layout title={account.nickname}>
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Account Header */}
        <Card>
          <CardContent className="pt-6 pb-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <Badge variant="secondary" className="mb-2">{account.type}</Badge>
                <p className="text-lg font-bold text-gray-900 dark:text-gray-100">{account.nickname}</p>
                <div className="flex items-center gap-2 mt-1">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {accountNumRevealed ? account.accountNumber.replace('****', '4020-') : account.accountNumber}
                  </p>
                  <button
                    onClick={() => setAccountNumRevealed(v => !v)}
                    className="text-xs text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 rounded"
                  >
                    {accountNumRevealed ? 'Hide' : 'Reveal'}
                  </button>
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Routing: {account.routingNumber}</p>
              </div>
              <button
                onClick={() => setBalanceHidden(h => !h)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 rounded"
                aria-label={balanceHidden ? 'Show balance' : 'Hide balance'}
              >
                {balanceHidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            <div className="mb-4">
              <p className="text-4xl font-bold text-gray-900 dark:text-gray-100">
                {balanceHidden ? '••••••' : formatCurrency(account.balance)}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Available: {balanceHidden ? '••••••' : formatCurrency(account.available)}
              </p>
              {account.interestRate && (
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                  APY: {account.interestRate}%
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <Button size="sm" onClick={() => navigate('/transfer')}>
                <ArrowLeftRight className="h-3.5 w-3.5 mr-1.5" />
                Transfer Out
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigate('/deposit')}>
                <Camera className="h-3.5 w-3.5 mr-1.5" />
                Deposit
              </Button>
              <Button variant="outline" size="sm">
                <FileText className="h-3.5 w-3.5 mr-1.5" />
                Statements
              </Button>
              <Button variant="outline" size="sm">
                <CreditCard className="h-3.5 w-3.5 mr-1.5" />
                Manage Card
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-md overflow-hidden flex-shrink-0">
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

          <div className="flex items-center gap-2 flex-1">
            <div className="flex-1">
              <label htmlFor="txn-search" className="sr-only">Search transactions</label>
              <Input
                id="txn-search"
                type="search"
                placeholder="Search transactions..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <Button variant="outline" size="sm" className="flex-shrink-0">
              Last 30 days ▾
            </Button>
          </div>
        </div>

        {/* Transaction list */}
        <Card>
          <CardContent className="pt-4 pb-4">
            {grouped.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-gray-500 dark:text-gray-400">No transactions match your search.</p>
                <Button variant="ghost" size="sm" className="mt-2" onClick={() => { setSearch(''); setActiveTab('all') }}>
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
                              {txn.status === 'pending' && (
                                <Badge variant="outline" className="text-xs">Pending</Badge>
                              )}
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

      {/* Transaction Detail Drawer */}
      {selectedTxn && (
        <TransactionDrawer
          txn={selectedTxn}
          account={account}
          onClose={() => setSelectedTxn(null)}
        />
      )}
    </Layout>
  )
}
