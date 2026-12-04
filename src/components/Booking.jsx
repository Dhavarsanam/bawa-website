import { SHOP } from '../data/shop'

const SERVICES = ['Custom suit', 'Shirt stitching', 'Wedding outfit', 'Alteration']
const TIMES = ['10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM', '8:00 PM']

// Frontend only: the request is sent to the shop as a WhatsApp message.
export default function Booking() {
  const now = new Date()
  const today = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)

  const submit = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    const message = [
      'Hi, I would like to book a tailoring appointment.',
      `Name: ${f.name}`,
      `Service: ${f.service}`,
      `Date: ${f.date.split('-').reverse().join('-')}`,
      `Time: ${f.time}`,
      f.note && `Note: ${f.note}`,
    ].filter(Boolean).join('\n')
    window.open(`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener')
  }

  return (
    <section className="section tinted">
      <div className="container">
        <form className="booking" onSubmit={submit}>
          <p className="kicker text-center">Reserve your slot</p>
          <h2 className="text-center mb-4">Book an <em>appointment</em></h2>
          <div className="row g-3">
            <label className="col-md-6">Your name<input name="name" className="form-control" required /></label>
            <label className="col-md-6">Service<select name="service" className="form-select">{SERVICES.map((s) => <option key={s}>{s}</option>)}</select></label>
            <label className="col-md-6">Date<input type="date" name="date" min={today} className="form-control" required /></label>
            <label className="col-md-6">Time<select name="time" className="form-select">{TIMES.map((t) => <option key={t}>{t}</option>)}</select></label>
            <label className="col-12">Note (optional)<textarea name="note" rows="3" className="form-control" /></label>
          </div>
          <button className="btn btn-accent w-100 mt-4" type="submit"><i className="bi bi-whatsapp" /> Send on WhatsApp</button>
        </form>
      </div>
    </section>
  )
}
