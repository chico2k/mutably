import dynamic from 'next/dynamic';
import { useState } from 'react';
import type { FormEvent } from 'react';

const ReCAPTCHA = dynamic(() => import('react-google-recaptcha'), {
  ssr: false,
});

const inputClass =
  'mt-2 block w-full rounded-md border-2 border-white bg-white px-4 py-3 text-base text-gray-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-300 focus:ring-offset-2 focus:ring-offset-gray-900';

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', required: false },
  { name: 'company', label: 'Company', type: 'text', autoComplete: 'organization', required: false },
];

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const ContactComponent = () => {
  const [status, setStatus] = useState<Status>('idle');
  const [captchaDone, setCaptchaDone] = useState(false);
  // reCAPTCHA contacts Google, so load it only once someone uses the form.
  const [touched, setTouched] = useState(false);
  const [captchaError, setCaptchaError] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!captchaDone) {
      setTouched(true);
      setCaptchaError(true);
      return;
    }

    const values = Object.fromEntries(new FormData(event.currentTarget));
    setStatus('sending');
    try {
      const response = await fetch('/api/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      setStatus(response.ok ? 'sent' : 'failed');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <section className='mx-auto max-w-2xl px-6'>
      <h2 className='text-2xl font-semibold text-gray-100 sm:text-3xl'>
        Contact
      </h2>

      {status === 'sent' ? (
        <p role='status' className='mt-8 text-gray-200'>
          Thanks for contacting us. We have received your message.
        </p>
      ) : (
        <form
          onSubmit={handleSubmit}
          onFocus={() => setTouched(true)}
          className='grid grid-cols-1 gap-y-6 py-8'
        >
          {fields.map(({ label, ...field }) => (
            <label
              key={field.name}
              className='block text-sm font-medium text-gray-200'
            >
              {label}
              <input {...field} maxLength={200} className={inputClass} />
            </label>
          ))}
          <label className='block text-sm font-medium text-gray-200'>
            Message
            <textarea
              name='message'
              rows={4}
              required
              maxLength={5000}
              className={inputClass}
            />
          </label>

          {touched && (
            <ReCAPTCHA
              sitekey='6LePoBsgAAAAANy765Nz0Jl4gtYgXsJego5D8nHT'
              theme='dark'
              onChange={(token) => {
                setCaptchaDone(Boolean(token));
                if (token) setCaptchaError(false);
              }}
            />
          )}

          {captchaError && (
            <p role='alert' className='text-sm text-red-400'>
              Please complete the reCAPTCHA.
            </p>
          )}
          {status === 'failed' && (
            <p role='alert' className='text-sm text-red-400'>
              Your message could not be sent. Please try again later.
            </p>
          )}

          <div>
            <button
              type='submit'
              disabled={status === 'sending'}
              className='cursor-pointer rounded-md bg-indigo-600 px-6 py-3 text-base font-medium text-white shadow-xs hover:bg-indigo-700 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-60'
            >
              {status === 'sending' ? 'Sending...' : 'Submit'}
            </button>
          </div>
        </form>
      )}
    </section>
  );
};

export default ContactComponent;
