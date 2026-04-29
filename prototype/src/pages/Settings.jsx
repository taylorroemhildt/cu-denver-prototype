import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MessageCircle, Phone, Calendar, X } from 'lucide-react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input, Label } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { currentUser } from '@/lib/mockData'
import { cn } from '@/lib/utils'

function Toggle({ checked, onChange, id, label }) {
  return (
    <button
      id={id}
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400',
        checked ? 'bg-gray-900 dark:bg-gray-100' : 'bg-gray-300 dark:bg-gray-600'
      )}
      aria-label={label}
    >
      <span
        className={cn(
          'pointer-events-none inline-block h-4 w-4 rounded-full bg-white dark:bg-gray-900 shadow ring-0 transition-transform',
          checked ? 'translate-x-4' : 'translate-x-0'
        )}
      />
    </button>
  )
}

function NotificationRow({ label, checked, onChange }) {
  const id = `notif-${label.toLowerCase().replace(/\s+/g, '-')}`
  return (
    <div className="flex items-center justify-between py-3">
      <label htmlFor={id} className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer">{label}</label>
      <Toggle id={id} checked={checked} onChange={onChange} label={label} />
    </div>
  )
}

function ConfirmDialog({ title, message, confirmLabel, onConfirm, onCancel }) {
  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-40" onClick={onCancel} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-xl w-full max-w-sm p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
            <button onClick={onCancel} className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 rounded ml-2 -mt-1">
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-5">{message}</p>
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={onCancel}>Cancel</Button>
            <Button variant="destructive" className="flex-1" onClick={onConfirm}>{confirmLabel}</Button>
          </div>
        </div>
      </div>
    </>
  )
}

export default function Settings() {
  const navigate = useNavigate()

  const [editingSection, setEditingSection] = useState(null)
  const [personalInfo, setPersonalInfo] = useState({
    firstName: currentUser.firstName,
    lastName: currentUser.lastName,
    email: currentUser.email,
    phone: currentUser.phone,
    address: currentUser.address,
  })
  const [editDraft, setEditDraft] = useState({})

  const [twoFAEnabled, setTwoFAEnabled] = useState(true)
  const [eStatements, setEStatements] = useState(true)

  const [notifications, setNotifications] = useState({
    lowBalance: true,
    largeTransaction: true,
    loginAlert: true,
    monthlyStatement: true,
    promotionalOffers: false,
  })

  const [showCloseDialog, setShowCloseDialog] = useState(false)
  const [changingPassword, setChangingPassword] = useState(false)

  function startEdit(section) {
    setEditDraft({ ...personalInfo })
    setEditingSection(section)
  }

  function saveEdit() {
    setPersonalInfo({ ...editDraft })
    setEditingSection(null)
  }

  function cancelEdit() {
    setEditingSection(null)
    setEditDraft({})
  }

  function toggleNotification(key) {
    setNotifications(n => ({ ...n, [key]: !n[key] }))
  }

  const statements = [
    { month: 'March 2026', filename: 'statement-2026-03.pdf' },
    { month: 'February 2026', filename: 'statement-2026-02.pdf' },
    { month: 'January 2026', filename: 'statement-2026-01.pdf' },
  ]

  return (
    <Layout title="Settings & Profile">
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Personal Information */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 space-y-4">
            {/* Name */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Name</p>
                <Button variant="ghost" size="sm" onClick={() => editingSection === 'name' ? cancelEdit() : startEdit('name')}>
                  {editingSection === 'name' ? 'Cancel' : 'Edit'}
                </Button>
              </div>
              {editingSection === 'name' ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="s-first-name">First Name</Label>
                      <Input id="s-first-name" value={editDraft.firstName} onChange={e => setEditDraft(d => ({ ...d, firstName: e.target.value }))} />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="s-last-name">Last Name</Label>
                      <Input id="s-last-name" value={editDraft.lastName} onChange={e => setEditDraft(d => ({ ...d, lastName: e.target.value }))} />
                    </div>
                  </div>
                  <Button size="sm" onClick={saveEdit}>Save Changes</Button>
                </div>
              ) : (
                <p className="text-sm text-gray-900 dark:text-gray-100">{personalInfo.firstName} {personalInfo.lastName}</p>
              )}
            </div>

            <Separator />

            {/* Email */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</p>
                <Button variant="ghost" size="sm" onClick={() => editingSection === 'email' ? cancelEdit() : startEdit('email')}>
                  {editingSection === 'email' ? 'Cancel' : 'Edit'}
                </Button>
              </div>
              {editingSection === 'email' ? (
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="s-email">Email</Label>
                    <Input id="s-email" type="email" value={editDraft.email} onChange={e => setEditDraft(d => ({ ...d, email: e.target.value }))} />
                  </div>
                  <Button size="sm" onClick={saveEdit}>Save Changes</Button>
                </div>
              ) : (
                <p className="text-sm text-gray-900 dark:text-gray-100">{personalInfo.email}</p>
              )}
            </div>

            <Separator />

            {/* Phone */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Phone Number</p>
                <Button variant="ghost" size="sm" onClick={() => editingSection === 'phone' ? cancelEdit() : startEdit('phone')}>
                  {editingSection === 'phone' ? 'Cancel' : 'Edit'}
                </Button>
              </div>
              {editingSection === 'phone' ? (
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="s-phone">Phone</Label>
                    <Input id="s-phone" type="tel" value={editDraft.phone} onChange={e => setEditDraft(d => ({ ...d, phone: e.target.value }))} />
                  </div>
                  <Button size="sm" onClick={saveEdit}>Save Changes</Button>
                </div>
              ) : (
                <p className="text-sm text-gray-900 dark:text-gray-100">{personalInfo.phone}</p>
              )}
            </div>

            <Separator />

            {/* Address */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Home Address</p>
                <Button variant="ghost" size="sm" onClick={() => editingSection === 'address' ? cancelEdit() : startEdit('address')}>
                  {editingSection === 'address' ? 'Cancel' : 'Edit'}
                </Button>
              </div>
              {editingSection === 'address' ? (
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="s-address">Address</Label>
                    <Input id="s-address" value={editDraft.address} onChange={e => setEditDraft(d => ({ ...d, address: e.target.value }))} />
                  </div>
                  <Button size="sm" onClick={saveEdit}>Save Changes</Button>
                </div>
              ) : (
                <p className="text-sm text-gray-900 dark:text-gray-100">{personalInfo.address}</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Security</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Password</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Last changed 3 months ago</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setChangingPassword(v => !v)}
                >
                  {changingPassword ? 'Cancel' : 'Change Password'}
                </Button>
              </div>
              {changingPassword && (
                <div className="mt-3 space-y-3 border-t border-gray-100 dark:border-gray-800 pt-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="cur-pass">Current Password</Label>
                    <Input id="cur-pass" type="password" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="new-pass">New Password</Label>
                    <Input id="new-pass" type="password" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="confirm-pass">Confirm New Password</Label>
                    <Input id="confirm-pass" type="password" />
                  </div>
                  <Button size="sm" onClick={() => setChangingPassword(false)}>Update Password</Button>
                </div>
              )}
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Two-Factor Authentication</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Receive a code via SMS on login</p>
              </div>
              <Toggle
                id="2fa-toggle"
                checked={twoFAEnabled}
                onChange={setTwoFAEnabled}
                label="Two-factor authentication"
              />
            </div>

            <Separator />

            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">Active Sessions</p>
              <div className="rounded-md bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-3 mb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Chrome on macOS</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Denver, CO · Current session</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Last active: Just now</p>
                  </div>
                  <span className="text-xs bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full px-2 py-0.5">Active</span>
                </div>
              </div>
              <Button variant="outline" size="sm" className="text-red-600 border-red-300 hover:bg-red-50 dark:text-red-400 dark:border-red-800 dark:hover:bg-red-950">
                Sign out all other devices
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Notifications</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              <NotificationRow label="Low balance alert" checked={notifications.lowBalance} onChange={() => toggleNotification('lowBalance')} />
              <NotificationRow label="Large transaction alert" checked={notifications.largeTransaction} onChange={() => toggleNotification('largeTransaction')} />
              <NotificationRow label="Login notification" checked={notifications.loginAlert} onChange={() => toggleNotification('loginAlert')} />
              <NotificationRow label="Monthly statement" checked={notifications.monthlyStatement} onChange={() => toggleNotification('monthlyStatement')} />
              <NotificationRow label="Promotional offers" checked={notifications.promotionalOffers} onChange={() => toggleNotification('promotionalOffers')} />
            </div>
          </CardContent>
        </Card>

        {/* Linked External Accounts */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Linked External Accounts</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 space-y-3">
            <div className="flex items-center justify-between rounded-md border border-gray-200 dark:border-gray-700 p-3">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Chase Checking ****3847</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Verified · Added Jan 12, 2026</p>
              </div>
              <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-full px-2.5 py-1">Verified</span>
            </div>
            <Button variant="outline" size="sm">
              + Add external account
            </Button>
          </CardContent>
        </Card>

        {/* Statements & Documents */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Statements & Documents</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">eStatements</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Enrolled since March 2018</p>
              </div>
              <Toggle
                id="estatements-toggle"
                checked={eStatements}
                onChange={setEStatements}
                label="eStatements"
              />
            </div>

            <Separator />

            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Recent Statements</p>
              <div className="space-y-2">
                {statements.map(stmt => (
                  <div key={stmt.month} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 dark:text-gray-300">{stmt.month}</span>
                    <button className="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 rounded">
                      Download PDF
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Support */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Support</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid sm:grid-cols-3 gap-3">
              <button className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400">
                <MessageCircle className="h-6 w-6 text-gray-500 dark:text-gray-400" />
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Live Chat</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Mon–Fri, 8am–8pm</p>
              </button>
              <a
                href="tel:3032391197"
                className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
              >
                <Phone className="h-6 w-6 text-gray-500 dark:text-gray-400" />
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Call Us</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">303-239-1197</p>
              </a>
              <button className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400">
                <Calendar className="h-6 w-6 text-gray-500 dark:text-gray-400" />
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Schedule a Call</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Book a time online</p>
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-red-200 dark:border-red-900">
          <CardHeader className="pb-3">
            <CardTitle className="text-red-600 dark:text-red-400">Danger Zone</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Close Account</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Permanently close your CU Denver membership. This action cannot be undone.
                </p>
              </div>
              <Button
                variant="destructive"
                size="sm"
                className="flex-shrink-0"
                onClick={() => setShowCloseDialog(true)}
              >
                Close Account
              </Button>
            </div>
          </CardContent>
        </Card>

      </div>

      {showCloseDialog && (
        <ConfirmDialog
          title="Close your account?"
          message="This will permanently close your CU Denver membership and all associated accounts. Any remaining balance will be mailed to you by check. This action cannot be undone."
          confirmLabel="Yes, close my account"
          onConfirm={() => { setShowCloseDialog(false); navigate('/') }}
          onCancel={() => setShowCloseDialog(false)}
        />
      )}
    </Layout>
  )
}
