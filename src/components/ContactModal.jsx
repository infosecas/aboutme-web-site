import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Send, X } from 'lucide-react';

export const ContactModal = ({ isOpen, onClose, accentColor }) => {
  const form = useRef();
  const [status, setStatus] = useState('idle');

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    emailjs.sendForm(
      'service_ki74pgj',
      'template_1ps353w',        // твой текущий Template ID
      form.current,
      'QMlBjQWfSxIFShOUB'        // твой Public Key
    )
      .then((result) => {
        console.log('SUCCESS!', result.text);
        setStatus('success');
        setTimeout(() => {
          onClose();
          setStatus('idle');
        }, 1800);
      })
      .catch((error) => {
        console.error('EmailJS Error:', error.text || error);
        setStatus('error');
      });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md">
      <div className="bg-[#0d0d0d]/95 border border-neutral-700 rounded-3xl w-full max-w-lg mx-4 overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Mail className="w-6 h-6" style={{ color: accentColor }} />
            <h2 className="text-xl font-semibold text-white">Send me a message</h2>
          </div>
          <button onClick={onClose} className="text-neutral-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form ref={form} onSubmit={sendEmail} className="p-6 space-y-6">
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="w-full bg-[#111] border border-neutral-700 rounded-2xl px-4 py-3 text-white"
          />

          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className="w-full bg-[#111] border border-neutral-700 rounded-2xl px-4 py-3 text-white"
          />

          <textarea
            name="message"
            rows="6"
            placeholder="Your message here..."
            required
            className="w-full bg-[#111] border border-neutral-700 rounded-3xl px-4 py-3 text-white resize-none"
          />

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full py-4 rounded-3xl text-black font-medium flex items-center justify-center gap-2 hover:scale-105 transition-all"
            style={{ backgroundColor: accentColor }}
          >
            {status === 'sending' ? 'Sending...' : (
              <>
                <Send className="w-5 h-5" /> Send Message
              </>
            )}
          </button>
        </form>

        {status === 'success' && (
          <div className="px-6 py-4 text-center bg-green-500/10 text-green-400 font-medium">
            Message sent successfully! ✅
          </div>
        )}
        {status === 'error' && (
          <div className="px-6 py-4 text-center bg-red-500/10 text-red-400 font-medium">
            Failed to send. Please try again.
          </div>
        )}
      </div>
    </div>
  );
};