import { useState } from 'react'

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('loading')

    const formData = new FormData(e.target)
    try {
      const res = await fetch('https://formspree.io/f/mrbyblbn', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('success')
        e.target.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="w-full bg-gray-50 text-gray-800">
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>

        <div className="space-y-2 mb-8">
          <p>
            Email:{' '}
            <a
              className="text-indigo-600 hover:underline"
              href="mailto:bernetes4321@gmail.com"
            >
              bernetes4321@gmail.com
            </a>
          </p>
          <p>
            LinkedIn:{' '}
            <a
              className="text-indigo-600 hover:underline"
              href="https://www.linkedin.com/in/bernabas-tesfaye-b65a93358/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn Profile
            </a>
          </p>
          <p>
            GitHub:{' '}
            <a
              className="text-indigo-600 hover:underline"
              href="https://github.com/Bernabas4321"
              target="_blank"
              rel="noreferrer"
            >
              GitHub 1
            </a>
          </p>
          <p>
            GitHub:{' '}
            <a
              className="text-indigo-600 hover:underline"
              href="https://github.com/Bernabastes"
              target="_blank"
              rel="noreferrer"
            >
              GitHub 2
            </a>
          </p>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-4"
          action="https://formspree.io/f/mrbyblbn"
          method="POST"
        >
          <input
            className="border rounded-lg p-3"
            name="name"
            placeholder="Name"
            required
          />
          <input
            className="border rounded-lg p-3"
            name="email"
            type="email"
            placeholder="Email"
            required
          />
          <textarea
            className="border rounded-lg p-3"
            name="message"
            rows={5}
            placeholder="Message"
            required
          />
          <button
            disabled={status === 'loading'}
            type="submit"
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-60"
          >
            {status === 'loading' ? 'Sending...' : 'Send'}
          </button>

          {status === 'success' && (
            <p className="text-green-600">Message sent successfully!</p>
          )}
          {status === 'error' && (
            <p className="text-red-600">Failed to send message. Please try again.</p>
          )}
        </form>
      </div>
    </section>
  )
}
