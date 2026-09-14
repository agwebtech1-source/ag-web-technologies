import { useState } from "react";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { NEED_OPTIONS } from "../../data/site";

const INITIAL = {
  name: "",
  reach: "",
  business: "",
  need: "Website",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.reach.trim()) next.reach = "Please enter a phone number or email.";
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("");
      return;
    }

    // Integration point: POST this payload to your email/API backend.
    setStatus(
      "Thanks — your details are ready. This site is not connected to an email service yet. Please call 9115612348 or email infor@agweb.com."
    );
  };

  return (
    <section id="contact" className="bg-ag-soft py-16 lg:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-ag-blue">CONTACT</p>
          <h2 className="mt-3 text-[clamp(1.7rem,3.2vw,2.45rem)] font-extrabold tracking-[-0.03em] text-ag-navy">
            Let's <span className="ag-text-grad">Talk</span>
          </h2>
          <p className="mt-4 max-w-md text-ag-text2">
            Tell us what you need — we'll get back to you with the right approach for your business.
          </p>
          <ul className="mt-8 space-y-5">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-5 w-5 text-ag-blue" />
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-ag-text2">PHONE</p>
                <a className="font-semibold text-ag-navy" href="tel:9115612348">
                  9115612348
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <Globe className="mt-0.5 h-5 w-5 text-ag-blue" />
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-ag-text2">WEBSITE</p>
                <a className="font-semibold text-ag-navy" href="https://agweb.com">
                  agweb.com
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-5 w-5 text-ag-blue" />
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-ag-text2">EMAIL</p>
                <a className="font-semibold text-ag-navy" href="mailto:infor@agweb.com">
                  infor@agweb.com
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 text-ag-blue" />
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-ag-text2">ADDRESS</p>
                <address className="not-italic font-semibold text-ag-navy">
                  7, Above Reliance Smart Bazar,
                  <br />
                  Tagore Nagar, Kapurthala
                </address>
              </div>
            </li>
          </ul>
        </div>

        <form className="rounded-xl border border-ag-border bg-white p-5 sm:p-6" onSubmit={onSubmit} noValidate>
          <Field label="Name *" error={errors.name}>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={onChange}
              autoComplete="name"
              className="field"
            />
          </Field>
          <Field label="Phone / Email *" error={errors.reach}>
            <input
              id="reach"
              name="reach"
              value={form.reach}
              onChange={onChange}
              autoComplete="email"
              className="field"
            />
          </Field>
          <Field label="Business Name">
            <input
              id="business"
              name="business"
              value={form.business}
              onChange={onChange}
              autoComplete="organization"
              className="field"
            />
          </Field>
          <Field label="What do you need?">
            <select id="need" name="need" value={form.need} onChange={onChange} className="field">
              {NEED_OPTIONS.map((opt) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
          </Field>
          <Field label="Message">
            <textarea
              id="message"
              name="message"
              rows="4"
              value={form.message}
              onChange={onChange}
              className="field resize-y"
            />
          </Field>
          <button type="submit" className="ag-grad mt-2 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold text-white sm:w-auto">
            Send Inquiry
          </button>
          {status ? <p className="mt-3 text-sm text-ag-text2">{status}</p> : null}
        </form>
      </div>
    </section>
  );
}

function Field({ label, error, children }) {
  const id = children.props.id;
  return (
    <div className="mb-3 grid gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-ag-navy">
        {label}
      </label>
      {children}
      {error ? <p className="text-xs text-ag-blue">{error}</p> : null}
    </div>
  );
}
