'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';

const initialState = {
  name: '',
  email: '',
  company: '',
  message: '',
};

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<string>('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email.';
    }
    if (!form.message.trim()) nextErrors.message = 'Tell us about your project.';
    return nextErrors;
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.currentTarget;
    setForm((current) => ({ ...current, [name]: value }));
    // Typing karaddi errors clear karanna
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setStatus('');
      return;
    }

    setErrors({});
    setStatus('Success! Your inquiry has been sent.');
    
    // Simulate API call and reset
    setTimeout(() => {
      setForm(initialState);
      setStatus('');
    }, 3000);
  };

  const inputStyles = (fieldName: string) => `
    w-full bg-white/5 border rounded-2xl px-5 py-4 outline-none transition-all duration-300
    text-white placeholder:text-slate-500
    ${errors[fieldName] ? 'border-rose-500/50 bg-rose-500/5' : 'border-white/10 focus:border-cyan-500 focus:bg-white/[0.08]'}
    focus:ring-4 focus:ring-cyan-500/10
  `;

  return (
    <form onSubmit={handleSubmit} className="relative space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <input
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            className={inputStyles('name')}
          />
          <AnimatePresence>
            {errors.name && (
              <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="text-[10px] text-rose-400 font-medium ml-2 uppercase tracking-wider">
                {errors.name}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-1">
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className={inputStyles('email')}
          />
          <AnimatePresence>
            {errors.email && (
              <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="text-[10px] text-rose-400 font-medium ml-2 uppercase tracking-wider">
                {errors.email}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <input
        name="company"
        type="text"
        value={form.company}
        onChange={handleChange}
        placeholder="Company (Optional)"
        className={inputStyles('company')}
      />

      <div className="space-y-1">
        <textarea
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your project"
          className={`${inputStyles('message')} resize-none`}
        />
        <AnimatePresence>
          {errors.message && (
            <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="text-[10px] text-rose-400 font-medium ml-2 uppercase tracking-wider">
              {errors.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <button 
        type="submit"
        className="group relative w-full py-4 bg-cyan-500 text-black font-bold rounded-2xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:bg-cyan-400 active:scale-[0.98] overflow-hidden"
      >
        <span className="flex items-center justify-center gap-2">
          {status ? 'Message Sent' : 'Send Inquiry'}
          {status ? <CheckCircle2 className="w-5 h-5" /> : <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
        </span>
      </button>

      <AnimatePresence>
        {status && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-center text-sm font-medium"
          >
            {status}
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}