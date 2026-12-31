import { useState } from 'react'
import {
  ChevronRight,
  Download,
  MessageSquare,
  Phone,
  ShieldAlert,
  Trash2,
} from 'lucide-react'
import { useNav } from '@/src/app/navigation'
import { Button } from '@/src/components/Button'
import { ListRow } from '@/src/components/ListRow'
import { TabScreen } from '@/src/components/Screen'
import { Sheet, SheetOption } from '@/src/components/Sheet'
import { Tag } from '@/src/components/Tag'
import { Toggle } from '@/src/components/Toggle'
import { useTaxiBy } from '@/src/store/TaxiByContext'

type ProfileSheet =
  | 'details'
  | 'language'
  | 'notifications'
  | 'privacy'
  | 'help'
  | 'signout'
  | null

const LANGUAGES = ['English', 'Sepedi', 'Setswana']

function Chevron() {
  return <ChevronRight size={18} className="text-muted shrink-0" aria-hidden="true" />
}

export function ProfileScreen() {
  const { navigate, reset } = useNav()
  const { user, profile, setLanguage, setNotifications, signOut, toast } = useTaxiBy()
  const [sheet, setSheet] = useState<ProfileSheet>(null)

  const name = user?.name ?? 'Thandi'
  const phone = user?.phone ?? '+27 82 123 4567'
  const notificationSummary =
    [profile.push ? 'Push' : null, profile.sms ? 'SMS' : null].filter(Boolean).join(' and ') ||
    'Off'

  const doSignOut = () => {
    setSheet(null)
    signOut()
    reset([{ name: 'login' }])
  }

  return (
    <>
      <TabScreen active="profile">
        <div className="px-5 pt-8">
          <div className="flex items-center gap-4">
            <span className="avatar h-16 w-16 text-[26px]">{name.charAt(0)}</span>
            <div>
              <h1 className="font-display text-[26px] leading-none font-black tracking-[-0.03em]">
                {name}
              </h1>
              <p className="text-muted mt-1.5 text-sm font-medium">{phone}</p>
            </div>
          </div>

          <div className="mt-4">
            <ListRow
              className="border-line border-t"
              title="Personal details"
              onClick={() => setSheet('details')}
              right={<Chevron />}
            />
            <ListRow
              title="Language"
              sub={profile.language}
              onClick={() => setSheet('language')}
              right={<Chevron />}
            />
            <ListRow
              title="Notifications"
              sub={notificationSummary}
              onClick={() => setSheet('notifications')}
              right={<Chevron />}
            />
            <ListRow
              title="Privacy and my data"
              sub="Download or delete my data"
              onClick={() => setSheet('privacy')}
              right={<Chevron />}
            />
            <ListRow
              title="Help and emergency contacts"
              onClick={() => setSheet('help')}
              right={<Chevron />}
            />
          </div>
        </div>

        <div className="px-5 pt-4 pb-8">
          <div className="card p-4">
            <h2 className="font-display text-[18px] font-extrabold tracking-[-0.02em]">
              Drive with TownRide
            </h2>
            <p className="text-muted mt-1 text-sm leading-relaxed">
              Join your taxi association’s local ride service.
            </p>
            {profile.applicationStatus === 'submitted' ? (
              <Tag tone="gold" className="mt-3">
                Application under review
              </Tag>
            ) : (
              <Button size="sm" className="mt-3" onClick={() => navigate({ name: 'apply' })}>
                Apply
              </Button>
            )}
          </div>

          <Button
            block
            variant="outline"
            className="mt-4 h-[48px] text-[15px]"
            onClick={() => setSheet('signout')}
          >
            Sign out
          </Button>
          <p className="text-muted mt-4 text-center text-xs font-medium">
            Lephalale Taxi Association · Pilot
          </p>
        </div>
      </TabScreen>

      <Sheet open={sheet === 'details'} onClose={() => setSheet(null)} title="Personal details">
        <dl className="pb-2 text-[15px]">
          <div className="border-line flex justify-between gap-4 border-b py-3">
            <dt className="text-muted">Name</dt>
            <dd className="font-bold">Thandi Mokoena</dd>
          </div>
          <div className="border-line flex justify-between gap-4 border-b py-3">
            <dt className="text-muted">Number</dt>
            <dd className="font-bold">{phone}</dd>
          </div>
          <div className="border-line flex justify-between gap-4 border-b py-3">
            <dt className="text-muted">Home area</dt>
            <dd className="font-bold">Marapong, Lephalale</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-muted">Association</dt>
            <dd className="font-bold">Lephalale Taxi Association</dd>
          </div>
        </dl>
        <p className="text-muted text-xs leading-relaxed">
          Your number is used for sign-in and booking messages only. Ask your marshal to
          change it.
        </p>
      </Sheet>

      <Sheet open={sheet === 'language'} onClose={() => setSheet(null)} title="Language">
        {LANGUAGES.map((language) => (
          <SheetOption
            key={language}
            title={language}
            selected={language === profile.language}
            onClick={() => {
              setLanguage(language)
              setSheet(null)
              toast(`Language set to ${language}`)
            }}
          />
        ))}
        <p className="text-muted pt-2 text-xs leading-relaxed">
          More languages are added as the association confirms them.
        </p>
      </Sheet>

      <Sheet
        open={sheet === 'notifications'}
        onClose={() => setSheet(null)}
        title="Notifications"
      >
        <div className="border-line flex items-center justify-between gap-4 border-b py-3.5">
          <div>
            <p className="text-[15px] font-bold">Push notifications</p>
            <p className="text-muted text-xs">Booking updates and ride offers</p>
          </div>
          <Toggle
            checked={profile.push}
            onChange={(value) => setNotifications({ push: value })}
            label="Push notifications"
          />
        </div>
        <div className="flex items-center justify-between gap-4 py-3.5">
          <div>
            <p className="text-[15px] font-bold">SMS fallback</p>
            <p className="text-muted text-xs">Important updates when you have no data</p>
          </div>
          <Toggle
            checked={profile.sms}
            onChange={(value) => setNotifications({ sms: value })}
            label="SMS fallback"
          />
        </div>
        <Button
          block
          variant="outline"
          className="mt-2 h-[46px] text-[15px]"
          onClick={() => {
            setSheet(null)
            toast('Notification settings saved')
          }}
        >
          Save
        </Button>
      </Sheet>

      <Sheet open={sheet === 'privacy'} onClose={() => setSheet(null)} title="Privacy and my data">
        <p className="text-muted pb-2 text-sm leading-relaxed">
          Under POPIA you can ask for a copy of your data or ask us to delete it. TaxiBy only
          keeps your number, your bookings and trip locations.
        </p>
        <SheetOption
          icon={<Download size={19} aria-hidden="true" />}
          title="Download my data"
          description="We’ll SMS you a link to your data"
          onClick={() => {
            setSheet(null)
            toast('We’ll SMS you a link to your data')
          }}
        />
        <SheetOption
          tone="danger"
          icon={<Trash2 size={19} aria-hidden="true" />}
          title="Delete my account"
          description="Removes your profile and booking history"
          onClick={() => {
            setSheet(null)
            toast('Deletion request sent to TaxiBy support')
          }}
        />
      </Sheet>

      <Sheet open={sheet === 'help'} onClose={() => setSheet(null)} title="Help and emergency contacts">
        <SheetOption
          icon={<Phone size={19} aria-hidden="true" />}
          title="Call the rank marshal"
          description="Lephalale Taxi Rank · 06:00–20:00"
          onClick={() => {
            setSheet(null)
            toast('Calling the rank marshal…')
          }}
        />
        <SheetOption
          icon={<ShieldAlert size={19} aria-hidden="true" />}
          title="Emergency: 10111"
          description="South African Police Service"
          onClick={() => {
            setSheet(null)
            toast('Calling 10111…')
          }}
        />
        <SheetOption
          icon={<MessageSquare size={19} aria-hidden="true" />}
          title="TaxiBy support"
          description="We reply by SMS within a day"
          onClick={() => {
            setSheet(null)
            toast('Support request sent')
          }}
        />
      </Sheet>

      <Sheet
        open={sheet === 'signout'}
        onClose={() => setSheet(null)}
        title="Sign out?"
        footer={
          <div className="flex flex-col gap-2">
            <Button block variant="outline" onClick={() => setSheet(null)}>
              Stay signed in
            </Button>
            <Button block variant="danger" onClick={doSignOut}>
              Sign out
            </Button>
          </div>
        }
      >
        <p className="text-muted pb-2 text-sm leading-relaxed">
          You’ll need a new SMS code to sign back in on this number. Your bookings stay saved.
        </p>
      </Sheet>
    </>
  )
}
