import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, Check, Camera, Info } from 'lucide-react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input, Label } from '@/components/ui/input'
import { accounts } from '@/lib/mockData'
import { formatCurrency, cn } from '@/lib/utils'

const STEPS = ['Account', 'Front', 'Back', 'Amount', 'Done']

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
                'h-0.5 w-8 sm:w-10 mx-1 mb-5',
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
          <p className="text-sm text-gray-500 dark:text-gray-400">{account.accountNumber} · Available: {formatCurrency(account.available)}</p>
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

export default function DepositCheck() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [selectedAccount, setSelectedAccount] = useState(null)
  const [amount, setAmount] = useState('250.00')

  function reset() {
    setStep(1)
    setSelectedAccount(null)
    setAmount('250.00')
  }

  return (
    <Layout title="Deposit a Check">
      <div className="max-w-lg mx-auto">
        <StepIndicator current={step} />

        {/* Step 1: Select Account */}
        {step === 1 && (
          <Card>
            <CardContent className="pt-6 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Where should we deposit this check?
              </h2>
              <div className="space-y-3">
                {accounts.map(acc => (
                  <AccountRadioCard
                    key={acc.id}
                    account={acc}
                    selected={selectedAccount?.id === acc.id}
                    onSelect={setSelectedAccount}
                  />
                ))}
              </div>
              <div className="flex justify-end mt-6">
                <Button onClick={() => setStep(2)} disabled={!selectedAccount}>
                  Next
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Capture Front */}
        {step === 2 && (
          <Card>
            <CardContent className="pt-6 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Capture the front of your check
              </h2>

              {/* Simulated camera view */}
              <div className="w-full aspect-[16/10] rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800 flex flex-col items-center justify-center mb-4">
                <Camera className="h-10 w-10 text-gray-400 dark:text-gray-500 mb-2" />
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Front of check</p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Position check within frame</p>
              </div>

              <p className="text-xs text-gray-400 dark:text-gray-500 text-center mb-4">
                <Info className="h-3.5 w-3.5 inline-block mr-1 align-text-bottom" aria-hidden="true" /> Lay check flat, ensure all 4 corners are visible
              </p>

              <Button className="w-full" onClick={() => setStep(3)}>
                <Camera className="h-4 w-4 mr-2" />
                Capture Front
              </Button>
              <div className="flex justify-start mt-4">
                <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Capture Back */}
        {step === 3 && (
          <Card>
            <CardContent className="pt-6 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Capture the back of your check
              </h2>

              <div className="w-full aspect-[16/10] rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800 flex flex-col items-center justify-center mb-4">
                <Camera className="h-10 w-10 text-gray-400 dark:text-gray-500 mb-2" />
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Back of check — endorse before capturing</p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Your signature goes on the back</p>
              </div>

              <p className="text-xs text-gray-400 dark:text-gray-500 text-center mb-4">
                <Info className="h-3.5 w-3.5 inline-block mr-1 align-text-bottom" aria-hidden="true" /> Sign the back of the check before capturing
              </p>

              <Button className="w-full" onClick={() => setStep(4)}>
                <Camera className="h-4 w-4 mr-2" />
                Capture Back
              </Button>
              <div className="flex justify-start mt-4">
                <Button variant="ghost" onClick={() => setStep(2)}>Back</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Confirm Amount */}
        {step === 4 && (
          <Card>
            <CardContent className="pt-6 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Confirm the check amount
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                Please verify the amount we detected from your check image.
              </p>

              <div className="space-y-1.5 mb-3">
                <Label htmlFor="check-amount">Check Amount</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 dark:text-gray-400 font-medium">$</span>
                  <Input
                    id="check-amount"
                    type="number"
                    min="0"
                    step="0.01"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    className="pl-7"
                  />
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-500">Amount auto-detected from check image</p>
              </div>

              <div className="rounded-md bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-3 text-sm mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Depositing into</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">{selectedAccount?.nickname}</span>
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-gray-500 dark:text-gray-400">Account</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">{selectedAccount?.accountNumber}</span>
                </div>
              </div>

              <div className="flex justify-between">
                <Button variant="ghost" onClick={() => setStep(3)}>Back</Button>
                <Button onClick={() => setStep(5)} disabled={!amount || parseFloat(amount) <= 0}>
                  Submit Deposit
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 5: Success */}
        {step === 5 && (
          <Card>
            <CardContent className="pt-10 pb-10">
              <div className="flex flex-col items-center text-center">
                <CheckCircle2 className="h-16 w-16 text-gray-900 dark:text-gray-100 mb-4" strokeWidth={1.5} />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  Deposit submitted
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                  Amount: <span className="font-semibold text-gray-900 dark:text-gray-100">{formatCurrency(parseFloat(amount) || 0)}</span>
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                  Into: <span className="font-semibold text-gray-900 dark:text-gray-100">{selectedAccount?.nickname}</span>
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                  Funds available by <span className="font-semibold text-gray-900 dark:text-gray-100">April 30, 2026</span>
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
                  Reference: <span className="font-mono font-semibold text-gray-900 dark:text-gray-100">DEP-20260429-0042</span>
                </p>
                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <Button variant="outline" className="flex-1" onClick={reset}>
                    Deposit another check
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
