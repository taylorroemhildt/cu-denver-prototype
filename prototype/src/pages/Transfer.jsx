import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, Check } from 'lucide-react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input, Label } from '@/components/ui/input'
import { accounts, recentRecipients } from '@/lib/mockData'
import { formatCurrency, cn } from '@/lib/utils'

const STEPS = ['From', 'To', 'Amount', 'Review', 'Done']

function StepIndicator({ current }) {
  return (
    <div className="flex items-center justify-center mb-8">
      {STEPS.map((label, i) => {
        const stepNum = i + 1
        const done = stepNum < current
        const active = stepNum === current
        return (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors',
                  done && 'bg-gray-900 border-gray-900 text-white dark:bg-gray-100 dark:border-gray-100 dark:text-gray-900',
                  active && 'bg-gray-900 border-gray-900 text-white dark:bg-gray-100 dark:border-gray-100 dark:text-gray-900',
                  !done && !active && 'border-gray-300 text-gray-400 dark:border-gray-700 dark:text-gray-600'
                )}
              >
                {done ? <Check className="h-4 w-4" /> : stepNum}
              </div>
              <span className={cn(
                'text-xs mt-1',
                active ? 'font-semibold text-gray-900 dark:text-gray-100' : 'text-gray-400 dark:text-gray-600'
              )}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={cn(
                'h-0.5 w-8 sm:w-12 mx-1 mb-5',
                done ? 'bg-gray-900 dark:bg-gray-100' : 'bg-gray-200 dark:bg-gray-800'
              )} />
            )}
          </div>
        )
      })}
    </div>
  )
}

function AccountRadioCard({ account, selected, onSelect }) {
  return (
    <button
      onClick={() => onSelect(account)}
      className={cn(
        'w-full text-left rounded-lg border-2 p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400',
        selected
          ? 'border-gray-900 bg-gray-50 dark:border-gray-100 dark:bg-gray-800'
          : 'border-gray-200 hover:border-gray-400 dark:border-gray-700 dark:hover:border-gray-500'
      )}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-gray-900 dark:text-gray-100">{account.nickname}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">{account.accountNumber} · {account.type}</p>
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mt-1">{formatCurrency(account.balance)}</p>
        </div>
        <div className={cn(
          'flex h-5 w-5 items-center justify-center rounded-full border-2 flex-shrink-0',
          selected ? 'border-gray-900 bg-gray-900 dark:border-gray-100 dark:bg-gray-100' : 'border-gray-300 dark:border-gray-600'
        )}>
          {selected && <div className="h-2 w-2 rounded-full bg-white dark:bg-gray-900" />}
        </div>
      </div>
    </button>
  )
}

function RecipientCard({ recipient, selected, onSelect }) {
  return (
    <button
      onClick={() => onSelect(recipient)}
      className={cn(
        'w-full text-left rounded-lg border-2 p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400',
        selected
          ? 'border-gray-900 bg-gray-50 dark:border-gray-100 dark:bg-gray-800'
          : 'border-gray-200 hover:border-gray-400 dark:border-gray-700 dark:hover:border-gray-500'
      )}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-gray-900 dark:text-gray-100">{recipient.name}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">{recipient.bank} ···· {recipient.lastFour}</p>
        </div>
        <div className={cn(
          'flex h-5 w-5 items-center justify-center rounded-full border-2 flex-shrink-0',
          selected ? 'border-gray-900 bg-gray-900 dark:border-gray-100 dark:bg-gray-100' : 'border-gray-300 dark:border-gray-600'
        )}>
          {selected && <div className="h-2 w-2 rounded-full bg-white dark:bg-gray-900" />}
        </div>
      </div>
    </button>
  )
}

export default function Transfer() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [fromAccount, setFromAccount] = useState(null)
  const [toTarget, setToTarget] = useState(null)
  const [toTab, setToTab] = useState('my')
  const [amount, setAmount] = useState('')
  const [memo, setMemo] = useState('')
  const [scheduleOption, setScheduleOption] = useState('now')

  function reset() {
    setStep(1)
    setFromAccount(null)
    setToTarget(null)
    setAmount('')
    setMemo('')
    setScheduleOption('now')
  }

  const recipientName = toTarget
    ? (toTarget.nickname || toTarget.name)
    : '—'

  return (
    <Layout title="Transfer Money">
      <div className="max-w-lg mx-auto">
        <StepIndicator current={step} />

        {/* Step 1: From Account */}
        {step === 1 && (
          <Card>
            <CardContent className="pt-6 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Which account are you sending from?
              </h2>
              <div className="space-y-3">
                {accounts.map(acc => (
                  <AccountRadioCard
                    key={acc.id}
                    account={acc}
                    selected={fromAccount?.id === acc.id}
                    onSelect={setFromAccount}
                  />
                ))}
              </div>
              <div className="flex justify-end mt-6">
                <Button onClick={() => setStep(2)} disabled={!fromAccount}>
                  Next
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: To Account / Recipient */}
        {step === 2 && (
          <Card>
            <CardContent className="pt-6 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Who are you sending to?
              </h2>

              {/* Tabs */}
              <div className="flex border-b border-gray-200 dark:border-gray-800 mb-4">
                <button
                  onClick={() => setToTab('my')}
                  className={cn(
                    'px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400',
                    toTab === 'my'
                      ? 'border-gray-900 text-gray-900 dark:border-gray-100 dark:text-gray-100'
                      : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                  )}
                >
                  My Accounts
                </button>
                <button
                  onClick={() => setToTab('other')}
                  className={cn(
                    'px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400',
                    toTab === 'other'
                      ? 'border-gray-900 text-gray-900 dark:border-gray-100 dark:text-gray-100'
                      : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                  )}
                >
                  Someone Else
                </button>
              </div>

              {toTab === 'my' ? (
                <div className="space-y-3">
                  {accounts
                    .filter(a => a.id !== fromAccount?.id)
                    .map(acc => (
                      <AccountRadioCard
                        key={acc.id}
                        account={acc}
                        selected={toTarget?.id === acc.id}
                        onSelect={setToTarget}
                      />
                    ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {recentRecipients.map(r => (
                    <RecipientCard
                      key={r.id}
                      recipient={r}
                      selected={toTarget?.id === r.id}
                      onSelect={setToTarget}
                    />
                  ))}
                  <button
                    onClick={() => setToTarget({ id: 'new', name: 'New Recipient', bank: 'External', lastFour: '0000' })}
                    className={cn(
                      'w-full rounded-lg border-2 border-dashed p-4 text-center text-sm text-gray-500 hover:border-gray-400 hover:text-gray-700 dark:text-gray-400 dark:hover:border-gray-500 dark:hover:text-gray-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400',
                      toTarget?.id === 'new' && 'border-gray-900 bg-gray-50 text-gray-900 dark:border-gray-100 dark:bg-gray-800 dark:text-gray-100'
                    )}
                  >
                    + Add new recipient
                  </button>
                </div>
              )}

              <div className="flex justify-between mt-6">
                <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                <Button onClick={() => setStep(3)} disabled={!toTarget}>Next</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Amount & Schedule */}
        {step === 3 && (
          <Card>
            <CardContent className="pt-6 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                How much would you like to send?
              </h2>

              {/* Big amount input */}
              <div className="flex items-center justify-center gap-2 my-6">
                <span className="text-4xl font-bold text-gray-400 dark:text-gray-500">$</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  className="w-48 bg-transparent text-5xl font-bold text-center text-gray-900 dark:text-gray-100 focus:outline-none focus-visible:ring-0 border-b-2 border-gray-300 dark:border-gray-600 pb-1"
                  aria-label="Transfer amount"
                />
              </div>

              {/* Schedule */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">When?</p>
                <div className="flex gap-3">
                  {[
                    { id: 'now', label: 'Send now' },
                    { id: 'later', label: 'Schedule for later' },
                  ].map(opt => (
                    <label
                      key={opt.id}
                      className={cn(
                        'flex-1 flex items-center justify-center gap-2 rounded-lg border-2 px-4 py-3 cursor-pointer text-sm font-medium transition-colors',
                        scheduleOption === opt.id
                          ? 'border-gray-900 bg-gray-50 text-gray-900 dark:border-gray-100 dark:bg-gray-800 dark:text-gray-100'
                          : 'border-gray-200 text-gray-500 hover:border-gray-400 dark:border-gray-700 dark:text-gray-400 dark:hover:border-gray-500'
                      )}
                    >
                      <input
                        type="radio"
                        name="schedule"
                        value={opt.id}
                        checked={scheduleOption === opt.id}
                        onChange={() => setScheduleOption(opt.id)}
                        className="sr-only"
                      />
                      {opt.label}
                    </label>
                  ))}
                </div>
                {scheduleOption === 'later' && (
                  <div className="mt-3">
                    <Label htmlFor="schedule-date">Scheduled date</Label>
                    <Input id="schedule-date" type="date" className="mt-1.5" defaultValue="2026-04-30" />
                  </div>
                )}
              </div>

              {/* Memo */}
              <div className="mb-4">
                <Label htmlFor="memo">Memo (optional)</Label>
                <Input
                  id="memo"
                  type="text"
                  placeholder="e.g. Rent, birthday gift..."
                  value={memo}
                  onChange={e => setMemo(e.target.value)}
                  className="mt-1.5"
                />
              </div>

              {/* Summary */}
              <div className="rounded-md bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">From</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">{fromAccount?.nickname}</span>
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-gray-500 dark:text-gray-400">To</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">{recipientName}</span>
                </div>
              </div>

              <div className="flex justify-between mt-6">
                <Button variant="ghost" onClick={() => setStep(2)}>Back</Button>
                <Button onClick={() => setStep(4)} disabled={!amount || parseFloat(amount) <= 0}>Next</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Review */}
        {step === 4 && (
          <Card>
            <CardContent className="pt-6 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Review your transfer
              </h2>

              <div className="space-y-3 border border-gray-200 dark:border-gray-800 rounded-lg p-4 mb-6">
                {[
                  { label: 'From', value: fromAccount?.nickname, step: 1 },
                  { label: 'To', value: recipientName, step: 2 },
                  { label: 'Amount', value: amount ? formatCurrency(parseFloat(amount)) : '—', step: 3 },
                  { label: 'Date', value: scheduleOption === 'now' ? 'Today, April 29, 2026' : 'Scheduled', step: 3 },
                  { label: 'Memo', value: memo || '—', step: 3 },
                  { label: 'Fee', value: '$0.00', step: null },
                ].map(row => (
                  <div key={row.label} className="flex items-center justify-between gap-4">
                    <span className="text-sm text-gray-500 dark:text-gray-400">{row.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{row.value}</span>
                      {row.step && (
                        <button
                          onClick={() => setStep(row.step)}
                          className="text-xs text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 rounded"
                        >
                          Change
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">
                By confirming, you authorize CU Denver to transfer the amount above from your account.
              </p>

              <Button className="w-full" onClick={() => setStep(5)}>
                Confirm Transfer
              </Button>
              <button
                onClick={() => setStep(3)}
                className="w-full text-center text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 mt-3 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 rounded"
              >
                Back
              </button>
            </CardContent>
          </Card>
        )}

        {/* Step 5: Confirmation */}
        {step === 5 && (
          <Card>
            <CardContent className="pt-10 pb-10">
              <div className="flex flex-col items-center text-center">
                <CheckCircle2 className="h-16 w-16 text-gray-900 dark:text-gray-100 mb-4" strokeWidth={1.5} />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  Transfer submitted
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                  Reference: <span className="font-mono font-semibold text-gray-900 dark:text-gray-100">REF-20260429-8821</span>
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                  Amount: <span className="font-semibold text-gray-900 dark:text-gray-100">{amount ? formatCurrency(parseFloat(amount)) : '—'}</span>
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
                  Funds will arrive by end of business today.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <Button variant="outline" className="flex-1" onClick={reset}>
                    Make another transfer
                  </Button>
                  <Button className="flex-1" onClick={() => navigate('/dashboard')}>
                    Back to Dashboard
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  )
}
