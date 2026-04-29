import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, Check, Clock } from 'lucide-react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input, Label } from '@/components/ui/input'
import { accounts, currentUser } from '@/lib/mockData'
import { cn } from '@/lib/utils'

const STEPS = ['Product', 'Personal', 'Identity', 'Funding', 'Review', 'Welcome']

function StepIndicator({ current }) {
  return (
    <div className="flex items-center justify-center mb-8 overflow-x-auto pb-1">
      {STEPS.map((label, i) => {
        const stepNum = i + 1
        const done = stepNum < current
        const active = stepNum === current
        return (
          <div key={label} className="flex items-center flex-shrink-0">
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
                'text-xs mt-1 whitespace-nowrap',
                active ? 'font-semibold text-gray-900 dark:text-gray-100' : 'text-gray-400 dark:text-gray-600'
              )}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={cn(
                'h-0.5 w-6 sm:w-10 mx-1 mb-5',
                done ? 'bg-gray-900 dark:bg-gray-100' : 'bg-gray-200 dark:bg-gray-800'
              )} />
            )}
          </div>
        )
      })}
    </div>
  )
}

export default function OpenAccount() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [fundingOption, setFundingOption] = useState('transfer')
  const [fundingAmount, setFundingAmount] = useState('25.00')
  const [fundingAccount, setFundingAccount] = useState(accounts[0])
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [onboarding, setOnboarding] = useState({
    directDeposit: false,
    mobileDeposit: false,
    savingsGoal: false,
  })

  const products = [
    {
      id: 'checking',
      name: 'Everyday Checking',
      type: 'Checking',
      highlight: '5% APY Rewards',
      features: ['No monthly fee', 'Debit card included', 'Mobile banking', 'Free ATM access'],
    },
    {
      id: 'savings',
      name: 'High-Yield Savings',
      type: 'Savings',
      highlight: '2.01% APY',
      features: ['No monthly fee', 'FDIC insured', 'Auto-save rules', 'Goal tracking'],
    },
  ]

  return (
    <Layout title="Open a New Account">
      <div className="max-w-2xl mx-auto">
        <StepIndicator current={step} />

        {/* Step 1: Choose Product */}
        {step === 1 && (
          <div>
            <div className="text-center mb-6">
              <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" /> About 5 minutes
              </p>
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mt-1">
                Which account would you like to open?
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {products.map(product => (
                <button
                  key={product.id}
                  onClick={() => { setSelectedProduct(product); setStep(2) }}
                  className={cn(
                    'text-left rounded-xl border-2 p-6 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400',
                    selectedProduct?.id === product.id
                      ? 'border-gray-900 bg-gray-50 dark:border-gray-100 dark:bg-gray-800'
                      : 'border-gray-200 hover:border-gray-400 bg-white dark:bg-gray-900 dark:border-gray-700 dark:hover:border-gray-500'
                  )}
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500 mb-1">{product.type}</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-1">{product.name}</p>
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">{product.highlight}</p>
                  <ul className="space-y-1.5">
                    {product.features.map(f => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Check className="h-3.5 w-3.5 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4">
                    <span className={cn(
                      'inline-block px-4 py-2 rounded-md text-sm font-medium',
                      selectedProduct?.id === product.id
                        ? 'bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900'
                        : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                    )}>
                      Select
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Personal Info */}
        {step === 2 && (
          <Card>
            <CardContent className="pt-6 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">Tell us about yourself</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
                This information is already on file for existing members.
              </p>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="full-name">Full Name</Label>
                  <Input
                    id="full-name"
                    type="text"
                    defaultValue={`${currentUser.firstName} ${currentUser.lastName}`}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input id="dob" type="date" defaultValue="1990-07-14" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="oa-email">Email Address</Label>
                  <Input id="oa-email" type="email" defaultValue={currentUser.email} />
                </div>
              </div>

              <div className="flex justify-between mt-6">
                <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                <Button onClick={() => setStep(3)}>Next</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Identity Verification */}
        {step === 3 && (
          <Card>
            <CardContent className="pt-6 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">We need to verify your identity</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
                This keeps your account safe and complies with federal requirements.
              </p>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="ssn">Last 4 digits of SSN</Label>
                  <Input id="ssn" type="password" maxLength={4} placeholder="••••" />
                  <div className="rounded-md bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-3 mt-1">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      <span className="font-semibold">Why do we need this?</span> Required by federal law (USA PATRIOT Act) to prevent fraud and protect your account. Your information is encrypted and never sold.
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="id-address">Home Address</Label>
                  <Input id="id-address" type="text" defaultValue={currentUser.address} />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="id-phone">Phone Number</Label>
                  <Input id="id-phone" type="tel" defaultValue={currentUser.phone} />
                </div>
              </div>

              <div className="flex justify-between mt-6">
                <Button variant="ghost" onClick={() => setStep(2)}>Back</Button>
                <Button onClick={() => setStep(4)}>Next</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Initial Funding */}
        {step === 4 && (
          <Card>
            <CardContent className="pt-6 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">Fund your new account</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
                Minimum opening deposit: $0 for checking, $25 for savings.
              </p>

              <div className="space-y-3">
                {/* Transfer from existing */}
                <label className={cn(
                  'flex items-start gap-3 rounded-lg border-2 p-4 cursor-pointer transition-colors',
                  fundingOption === 'transfer'
                    ? 'border-gray-900 bg-gray-50 dark:border-gray-100 dark:bg-gray-800'
                    : 'border-gray-200 dark:border-gray-700'
                )}>
                  <input
                    type="radio"
                    name="funding"
                    value="transfer"
                    checked={fundingOption === 'transfer'}
                    onChange={() => setFundingOption('transfer')}
                    className="mt-0.5 focus:ring-gray-400"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-gray-100 text-sm">Transfer from existing account</p>
                    {fundingOption === 'transfer' && (
                      <div className="mt-3 space-y-3">
                        <div className="space-y-1.5">
                          <Label htmlFor="fund-source">Source Account</Label>
                          <select
                            id="fund-source"
                            value={fundingAccount.id}
                            onChange={e => setFundingAccount(accounts.find(a => a.id === e.target.value))}
                            className="h-9 w-full rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 dark:border-gray-700 dark:bg-gray-700 dark:text-gray-100"
                          >
                            {accounts.map(acc => (
                              <option key={acc.id} value={acc.id}>{acc.nickname} — {acc.accountNumber}</option>
                            ))}
                          </select>
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="fund-amount">Amount</Label>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 dark:text-gray-400">$</span>
                            <Input
                              id="fund-amount"
                              type="number"
                              min="0"
                              step="0.01"
                              value={fundingAmount}
                              onChange={e => setFundingAmount(e.target.value)}
                              className="pl-7"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </label>

                {/* Fund later */}
                <label className={cn(
                  'flex items-start gap-3 rounded-lg border-2 p-4 cursor-pointer transition-colors',
                  fundingOption === 'later'
                    ? 'border-gray-900 bg-gray-50 dark:border-gray-100 dark:bg-gray-800'
                    : 'border-gray-200 dark:border-gray-700'
                )}>
                  <input
                    type="radio"
                    name="funding"
                    value="later"
                    checked={fundingOption === 'later'}
                    onChange={() => setFundingOption('later')}
                    className="mt-0.5 focus:ring-gray-400"
                  />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100 text-sm">I'll fund it later</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Skip the initial deposit for now</p>
                  </div>
                </label>
              </div>

              <div className="flex justify-between mt-6">
                <Button variant="ghost" onClick={() => setStep(3)}>Back</Button>
                <Button onClick={() => setStep(5)}>Next</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 5: Review & Agree */}
        {step === 5 && (
          <Card>
            <CardContent className="pt-6 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Review & Agree</h2>

              <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-4 mb-5 space-y-3">
                {[
                  { label: 'Account Type', value: selectedProduct?.type },
                  { label: 'Account Name', value: selectedProduct?.name },
                  { label: 'Applicant', value: `${currentUser.firstName} ${currentUser.lastName}` },
                  { label: 'Email', value: currentUser.email },
                  {
                    label: 'Initial Funding',
                    value: fundingOption === 'later'
                      ? 'Fund later'
                      : `$${fundingAmount} from ${fundingAccount?.nickname}`
                  },
                ].map(row => (
                  <div key={row.label} className="flex justify-between gap-4">
                    <span className="text-sm text-gray-500 dark:text-gray-400">{row.label}</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100 text-right">{row.value}</span>
                  </div>
                ))}
              </div>

              <label className="flex items-start gap-3 mb-6 cursor-pointer">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={e => setTermsAccepted(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-gray-300 focus:ring-gray-400"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  I agree to the{' '}
                  <button type="button" className="underline hover:text-gray-900 dark:hover:text-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 rounded">
                    Account Agreement
                  </button>{' '}
                  and{' '}
                  <button type="button" className="underline hover:text-gray-900 dark:hover:text-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 rounded">
                    Electronic Disclosure
                  </button>
                </span>
              </label>

              <Button
                className="w-full"
                disabled={!termsAccepted}
                onClick={() => setStep(6)}
              >
                Open My Account
              </Button>
              <div className="flex justify-start mt-3">
                <Button variant="ghost" size="sm" onClick={() => setStep(4)}>Back</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 6: Welcome */}
        {step === 6 && (
          <Card>
            <CardContent className="pt-10 pb-10">
              <div className="flex flex-col items-center text-center">
                <CheckCircle2 className="h-16 w-16 text-gray-900 dark:text-gray-100 mb-4" strokeWidth={1.5} />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-1">
                  Welcome, {currentUser.firstName}!
                </h2>
                <p className="text-base text-gray-600 dark:text-gray-400 mb-1">
                  Your {selectedProduct?.name} is now open.
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                  Account number: <span className="font-mono font-semibold text-gray-900 dark:text-gray-100">****7291</span>
                </p>

                {/* Onboarding checklist */}
                <div className="w-full rounded-lg border border-gray-200 dark:border-gray-800 p-4 mb-6 text-left">
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Get started</p>
                  {[
                    { key: 'directDeposit', label: 'Set up direct deposit' },
                    { key: 'mobileDeposit', label: 'Enable mobile deposit' },
                    { key: 'savingsGoal', label: 'Create a savings goal' },
                  ].map(item => (
                    <label key={item.key} className="flex items-center gap-3 mb-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={onboarding[item.key]}
                        onChange={e => setOnboarding(o => ({ ...o, [item.key]: e.target.checked }))}
                        className="h-4 w-4 rounded border-gray-300 focus:ring-gray-400"
                      />
                      <span className={cn(
                        'text-sm',
                        onboarding[item.key]
                          ? 'line-through text-gray-400 dark:text-gray-600'
                          : 'text-gray-700 dark:text-gray-300'
                      )}>
                        {item.label}
                      </span>
                    </label>
                  ))}
                </div>

                <Button className="w-full" onClick={() => navigate('/dashboard')}>
                  Go to Dashboard
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  )
}
