import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { backendConfigured, supabase } from '@/lib/supabase'
import { Seo } from '@/lib/seo'

type Inquiry = { reference: string; full_name: string; email: string; service: string; project_name: string; created_at: string }

export function Admin() {
  const [session, setSession] = useState<Session | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [inquiries, setInquiries] = useState<Inquiry[]>([])

  useEffect(() => {
    if (!supabase) return
    void supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next))
    return () => data.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!supabase || !session) return
    void supabase.from('kapongo_inquiries').select('reference, full_name, email, service, project_name, created_at').order('created_at', { ascending: false }).then(({ data, error }) => {
      if (error) setMessage(error.message)
      else setInquiries(data ?? [])
    })
  }, [session])

  async function signIn(event: React.FormEvent) {
    event.preventDefault()
    if (!supabase) return
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setMessage(error ? error.message : 'Signed in.')
  }

  return (
    <section className="wrap py-28">
      <Seo title="Staff access | Kapongo Energy" description="Authorised staff access for Kapongo Energy." path="/admin" noindex />
      <h1 className="display text-5xl text-navy">Staff access</h1>
      {!backendConfigured || !supabase ? (
        <div className="mt-6 max-w-2xl space-y-3 text-ink-soft">
          <p>The administrative dashboard is not connected. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY, apply the SQL migration to a dedicated Supabase project, create a staff user, and add that email to kapongo_admins.</p>
          <p>Until then, public pages use the company profile built into the website. Inquiries are not stored and are not reported as submitted.</p>
        </div>
      ) : !session ? (
        <form className="mt-8 grid max-w-md gap-4" onSubmit={(event) => void signIn(event)}>
          <label className="field"><span>Email</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label>
          <label className="field"><span>Password</span><input type="password" value={password} onChange={(event) => setPassword(event.target.value)} /></label>
          <button className="btn btn-primary" type="submit">Sign in</button>
          {message && <p role="status">{message}</p>}
        </form>
      ) : (
        <div className="mt-8">
          <div className="flex items-center justify-between gap-4">
            <p>Signed in as {session.user.email}</p>
            <button type="button" className="btn btn-line" onClick={() => void supabase?.auth.signOut()}>Sign out</button>
          </div>
          {message && <p className="mt-4" role="status">{message}</p>}
          <h2 className="mt-10 font-display text-3xl text-navy">Quote requests</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-navy">
                  <th className="py-2 pr-4">Reference</th>
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Service</th>
                  <th className="py-2 pr-4">Project</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((item) => (
                  <tr key={item.reference} className="border-b border-navy/15">
                    <td className="py-3 pr-4 font-mono">{item.reference}</td>
                    <td className="py-3 pr-4">{item.full_name}<br />{item.email}</td>
                    <td className="py-3 pr-4">{item.service}</td>
                    <td className="py-3 pr-4">{item.project_name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {inquiries.length === 0 && <p className="mt-4 text-ink-soft">No inquiries have been stored, or this account cannot read them.</p>}
          </div>
          <Settings />
        </div>
      )}
    </section>
  )
}

function Settings() {
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [note, setNote] = useState('')

  async function save(event: React.FormEvent) {
    event.preventDefault()
    if (!supabase) return
    const rows: { key: string; value: string }[] = []
    if (phone.trim()) rows.push({ key: 'phone', value: phone.trim() })
    if (email.trim()) rows.push({ key: 'email', value: email.trim() })
    if (rows.length === 0) {
      setNote('Enter a telephone number or email before saving.')
      return
    }
    const { error } = await supabase.from('kapongo_settings').upsert(rows)
    setNote(error ? error.message : 'Contact details saved.')
  }

  return (
    <form className="mt-12 grid max-w-lg gap-4" onSubmit={(event) => void save(event)}>
      <h2 className="font-display text-3xl text-navy">Published contact details</h2>
      <label className="field"><span>Telephone</span><input value={phone} onChange={(event) => setPhone(event.target.value)} /></label>
      <label className="field"><span>Email</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label>
      <button className="btn btn-primary" type="submit">Save</button>
      {note && <p role="status">{note}</p>}
    </form>
  )
}
