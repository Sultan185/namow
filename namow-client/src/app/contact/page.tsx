import ContactForm from '@/components/contact/ContactForm';

export const metadata = { title: 'Secure Comms', description: 'Zero Latency Delivery.' };

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#030712] flex flex-col justify-center py-16 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[20%] w-[35rem] h-[35rem] rounded-full bg-indigo-500/10 blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[20%] w-[40rem] h-[40rem] rounded-full bg-blue-600/10 blur-[130px] mix-blend-screen" />
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 p-[1.5px] shadow-[0_0_30px_rgba(99,102,241,0.3)]">
            <div className="w-full h-full rounded-2xl bg-[#030712] flex items-center justify-center">
              <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
          </div>
        </div>
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Secure Communications
        </h2>
        <p className="mt-3 text-center text-sm font-medium text-slate-400">
          Enterprise-grade zero latency transmission.
        </p>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-[32rem] relative z-10">
        <div className="bg-[#0f172a]/60 backdrop-blur-2xl py-10 px-8 shadow-2xl sm:rounded-3xl border border-slate-700/50 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none" />
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
