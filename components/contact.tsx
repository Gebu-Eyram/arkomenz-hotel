import { Clock, Mail, MapPin, Phone } from "lucide-react";

const contactDetails = [
  {
    title: "Visit Our Hotel",
    description:
      "AK-379-9139, Gyinyase, Arkoh-Mensah Avenue opposite Kumasi High School., Kumasi, Ashanti",
    icon: MapPin,
  },
  {
    title: "Call Our Team",
    description: "050 6205363 / 024 4750633",
    icon: Phone,
  },
  {
    title: "Email Us",
    description: "arkohmenzhotel@gmail.com",
    icon: Mail,
  },
  {
    title: "Front Desk Hours",
    description: "Open daily from 6:00 AM – 10:00 PM",
    icon: Clock,
  },
];

const Contact = () => {
  return (
    <section
      id="contact"
      className="scroll-mt-32 bg-white pt-36 pb-24 font-sans text-slate-900 sm:scroll-mt-40 sm:pt-40"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 sm:px-10">
        <header className="max-w-3xl space-y-6">
          <p className="text-xs uppercase tracking-[0.35em] text-emerald-600/80">
            Contact
          </p>
          <h1 className="text-4xl font-medium leading-tight text-balance text-slate-900 lg:text-5xl ">
            Let&apos;s plan your next stay in Kumasi together
          </h1>
          <p className=" text-slate-600 lg:text-lg">
            Share your plans with us and our hospitality team will curate a
            tailored experience, from airport transfers to in-room surprises.
          </p>
        </header>

        <div className="grid gap-12 lg:grid-cols-[1.05fr,1fr]">
          <div className="space-y-10">
            <div className="grid gap-4 sm:grid-cols-2">
              {contactDetails.map((detail) => (
                <article
                  key={detail.title}
                  className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-500/60 hover:shadow-lg"
                >
                  <detail.icon className="mb-4 h-8 w-8 text-emerald-500 transition group-hover:text-emerald-600" />
                  <h2 className="text-lg font-semibold text-slate-900">
                    {detail.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    {detail.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="rounded-[28px] border border-emerald-100 bg-emerald-50/60 p-8 text-sm text-emerald-800 sm:p-10">
              <h3 className="text-2xl font-semibold text-emerald-900">
                Hospitality that feels personal
              </h3>
              <p className="mt-3 leading-relaxed">
                Every enquiry is handled by our onsite reservations desk. Expect
                a thoughtful response with curated options within one business
                day, or sooner for urgent requests.
              </p>
            </div>
          </div>

          <form className="space-y-6 rounded-[32px] border border-slate-200 bg-white p-8 shadow-xl sm:p-10">
            <div className="space-y-2">
              <h3 className="text-2xl font-semibold text-slate-900">
                Tell us about your stay
              </h3>
              <p className="text-sm text-slate-600">
                Provide a few details and we will get back to you with
                personalised suggestions.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-slate-700">
                Full Name
                <input
                  type="text"
                  name="name"
                  placeholder="Kofi Mensah"
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700">
                Email Address
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-slate-700">
                Phone Number
                <input
                  type="tel"
                  name="phone"
                  placeholder="(+233) 24 000 0000"
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700">
                Preferred Check-in
                <input
                  type="date"
                  name="checkin"
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                />
              </label>
            </div>

            <label className="space-y-2 text-sm font-medium text-slate-700">
              Message
              <textarea
                name="message"
                rows={4}
                placeholder="Share details on the occasion, room preferences, or special requests."
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              />
            </label>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Submit Inquiry
            </button>

            <p className="text-xs text-slate-500">
              We respond to every enquiry within one business day. For urgent
              assistance, kindly call the front desk directly.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
