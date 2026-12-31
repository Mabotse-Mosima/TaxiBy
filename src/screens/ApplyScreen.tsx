import { useState } from 'react'
import { FileText } from 'lucide-react'
import { useNav } from '@/src/app/navigation'
import { Button } from '@/src/components/Button'
import { Screen } from '@/src/components/Screen'
import { ScreenHeader } from '@/src/components/ScreenHeader'
import { Tag } from '@/src/components/Tag'
import { useTaxiBy } from '@/src/store/TaxiByContext'

const DOCUMENTS = [
  'ID document',
  'Driver’s licence',
  'Vehicle registration',
  'Proof of insurance',
]

export function ApplyScreen() {
  const { back } = useNav()
  const { user, submitDriverApplication, toast } = useTaxiBy()
  const [uploaded, setUploaded] = useState<Record<string, boolean>>({})
  const [form, setForm] = useState({
    name: 'Thandi Mokoena',
    phone: user?.phone ?? '+27 82 123 4567',
    vehicle: 'White Toyota Corolla',
    plate: 'L 456 XYZ',
  })

  const allUploaded = DOCUMENTS.every((document) => uploaded[document])

  const upload = (document: string) => {
    setUploaded((previous) => ({ ...previous, [document]: true }))
    toast(`${document} uploaded`)
  }

  const submit = () => {
    submitDriverApplication()
    back()
  }

  return (
    <Screen
      footer={
        <Button block disabled={!allUploaded} onClick={submit}>
          Submit application
        </Button>
      }
    >
      <ScreenHeader title="Drive with TownRide" onBack={back} />
      <div className="px-5 pb-6">
        <p className="text-muted text-sm leading-relaxed">
          Apply in the app or at the rank with a marshal’s help. Your association reviews
          every driver and vehicle before approval.
        </p>

        <div className="note note--gold mt-3">
          <b>Association approval is not a government operating licence.</b> You still need
          the licences and permits the law requires.
        </div>

        <div className="mt-4 space-y-3">
          <label className="block">
            <span className="field-label">Full name</span>
            <input
              className="field"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              autoComplete="name"
            />
          </label>
          <label className="block">
            <span className="field-label">Phone number</span>
            <input
              className="field"
              value={form.phone}
              onChange={(event) => setForm({ ...form, phone: event.target.value })}
              inputMode="tel"
              autoComplete="tel"
            />
          </label>
          <label className="block">
            <span className="field-label">Vehicle</span>
            <input
              className="field"
              value={form.vehicle}
              onChange={(event) => setForm({ ...form, vehicle: event.target.value })}
            />
          </label>
          <label className="block">
            <span className="field-label">Registration number</span>
            <input
              className="field uppercase"
              value={form.plate}
              onChange={(event) => setForm({ ...form, plate: event.target.value })}
            />
          </label>
        </div>

        <p className="label mt-6 mb-1">Documents</p>
        <div>
          {DOCUMENTS.map((document) => (
            <div key={document} className="list-row">
              <span className="icon-disc">
                <FileText size={19} aria-hidden="true" />
              </span>
              <span className="flex-1 text-[15px] font-bold">{document}</span>
              {uploaded[document] ? (
                <Tag tone="green">Uploaded</Tag>
              ) : (
                <Button size="sm" variant="outline" onClick={() => upload(document)}>
                  Upload
                </Button>
              )}
            </div>
          ))}
        </div>

        <p className="text-muted mt-2 text-xs leading-relaxed">
          {allUploaded
            ? 'All documents are in. Your marshal can also help you upload at the rank.'
            : 'Upload clear photos of each document. Files are stored privately and only the association can see them.'}
        </p>
      </div>
    </Screen>
  )
}
