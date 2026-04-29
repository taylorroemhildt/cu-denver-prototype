import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ArrowLeftRight, Camera, CreditCard, PlusCircle } from 'lucide-react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { accounts, transactions, currentUser } from '@/lib/mockData'
import CategoryIcon from '@/components/ui/CategoryIcon'
import { Lightbulb } from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'

function AccountCard({ account }) {
  const [hidden, setHidden] = useState(false)
  const navigate = useNavigate()

  return (
    <Card className="flex-1 min-w-[260px]">
      <CardContent className="pt-5 pb-5">
        <div className="flex items-start justify-between mb-3">
          <Badge variant="secondary">{account.type}</Badge>
          <button
            onClick={() => setHidden(h => !h)}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 rounded"
            aria-label={hidden ? 'Show balance' : 'Hide balance'}
          >
            {hidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5">
          {account.nickname}
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mb-3">{account.accountNumber}</p>

        <p className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-1">
          {hidden ? '••••••' : formatCurrency(account.balance)}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Available: {hidden ? '••••••' : formatCurrency(account.available)}
        </p>

        <div className="flex gap-2 mt-4">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => navigate(`/accounts/${account.id}`)}
          >
            View Account
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="flex-1"
            onClick={() => navigate('/transfer')}
          >
            Transfer
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

const quickActions = [
  { label: 'Transfer', icon: ArrowLeftRight, to: '/transfer' },
  { label: 'Deposit', icon: Camera, to: '/deposit' },
  { label: 'Pay Bill', icon: CreditCard, to: null },
  { label: 'Open Account', icon: PlusCircle, to: '/open-account' },
]

const recentTxns = [...transactions]
  .sort((a, b) => new Date(b.date) - new Date(a.date))
  .slice(0, 5)

function getAccountName(accountId) {
  const acc = accounts.find(a => a.id === accountId)
  return acc ? acc.type : accountId
}

export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <Layout title="Dashboard">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Greeting */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Good morning, {currentUser.firstName}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Tuesday, April 29, 2026
          </p>
        </div>

        {/* Account Cards */}
        <div className="flex flex-wrap gap-4">
          {accounts.map(account => (
            <AccountCard key={account.id} account={account} />
          ))}
        </div>

        {/* Quick Actions */}
        <Card>
          <CardContent className="pt-5 pb-5">
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">Quick Actions</p>
            <div className="grid grid-cols-4 gap-2">
              {quickActions.map(action => (
                <button
                  key={action.label}
                  onClick={() => action.to ? navigate(action.to) : null}
                  className="flex flex-col items-center justify-center gap-2 rounded-lg p-3 h-24 text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
                  title={!action.to ? 'Coming soon' : undefined}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
                    <action.icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-medium">{action.label}</span>
                  {!action.to && (
                    <span className="text-xs text-gray-400 dark:text-gray-500 -mt-1">Coming soon</span>
                  )}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Recent Transactions</CardTitle>
              <Link
                to="/transactions"
                className="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 underline"
              >
                View all →
              </Link>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-1">
              {recentTxns.map(txn => (
                <button
                  key={txn.id}
                  onClick={() => navigate(`/accounts/${txn.accountId}`)}
                  className="flex w-full items-center gap-3 rounded-md px-2 py-2.5 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
                >
                  <span className="flex-shrink-0 w-7 flex items-center justify-center text-gray-400 dark:text-gray-500">
                    <CategoryIcon category={txn.category} />
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{txn.merchant}</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500">{formatDate(txn.date)}</p>
                  </div>
                  <Badge variant="secondary" className="flex-shrink-0 hidden sm:inline-flex">
                    {getAccountName(txn.accountId)}
                  </Badge>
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
          </CardContent>
        </Card>

        {/* Community Spotlight */}
        <Card className="bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardContent className="pt-5 pb-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500 mb-2">
              From Your Credit Union
            </p>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              <Lightbulb className="h-4 w-4 inline-block mr-1.5 text-gray-400 dark:text-gray-500 align-text-bottom flex-shrink-0" aria-hidden="true" />
              Did you know? Members earned an average of $234 in interest last year. Set up a savings goal to maximize your earnings.
            </p>
            <button className="mt-3 text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 rounded">
              Learn more
            </button>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
