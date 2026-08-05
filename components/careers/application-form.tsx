'use client';

import React, { useState, useTransition, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  UploadCloud,
  FileText,
  X,
  Loader2,
  Send,
  Briefcase,
  User,
  Mail,
  Phone,
  Linkedin,
  Sparkles,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { jobs } from '@/config/site';
import { submitApplication } from '@/actions/careers';
import { toast } from 'sonner';

type FormErrors = Record<string, string[]>;

const experienceLevels = ['1–3 Years', '3–5 Years', '5–8 Years', '8+ Years / Senior'];

const springConfig = { type: 'spring' as const, stiffness: 350, damping: 25 };

export function ApplicationForm() {
  const [isPending, startTransition] = useTransition();
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState<string | null>(null);

  // Resume File State
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Interactive Selection State
  const [selectedJobId, setSelectedJobId] = useState<string>(jobs[0]?.id || '');
  const [selectedExp, setSelectedExp] = useState<string>('3–5 Years');

  const handleFileChange = (uploadedFile: File | undefined) => {
    if (!uploadedFile) return;

    if (uploadedFile.size > 10 * 1024 * 1024) {
      toast.error('File size exceeds 10MB limit.');
      return;
    }

    const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(uploadedFile.type)) {
      toast.error('Please upload a PDF or DOC/DOCX file.');
      return;
    }

    setFile(uploadedFile);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    formData.set('jobId', selectedJobId);
    formData.set('experience', selectedExp);
    if (file) {
      formData.set('resumeName', file.name);
    }

    setErrors({});
    startTransition(async () => {
      const result = await submitApplication(undefined, formData);
      if (result.success) {
        setSuccess(result.message ?? 'Application submitted successfully!');
        toast.success('Your application is with our engineering recruiters!');
      } else if (result.errors) {
        setErrors(result.errors);
        toast.error('Please fix the highlighted fields.');
      }
    });
  }

  /* Success Screen */
  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={springConfig}
        className="rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-8 sm:p-10 text-center shadow-2xl text-white space-y-6"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
          <CheckCircle2 className="h-8 w-8 animate-bounce" />
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl font-extrabold tracking-tight">Application Received</h3>
          <p className="text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
            {success} Our technical talent lead will review your profile within 48 hours.
          </p>
        </div>

        <div className="pt-4 border-t border-zinc-800/80 rounded-2xl bg-zinc-900/50 p-6 text-left space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider">
            <Sparkles className="h-4 w-4" />
            <span>Next Steps in the Process</span>
          </div>
          <ul className="space-y-2 text-xs text-zinc-300">
            <li className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              <span>1. Resume & GitHub / Portfolio Triage</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              <span>2. 30-Min Technical Chat with Engineering Lead</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              <span>3. Live Architecture Deep-Dive Challenge</span>
            </li>
          </ul>
        </div>

        <button
          onClick={() => {
            setSuccess(null);
            setFile(null);
          }}
          className="inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Apply for another position</span>
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6 text-left">
      {/* Role Selection Dropdown / Selector */}
      <div className="space-y-2">
        <Label htmlFor="jobId" className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
          <Briefcase className="h-3.5 w-3.5 text-cyan-500" />
          Target Role *
        </Label>
        <select
          id="jobId"
          name="jobId"
          value={selectedJobId}
          onChange={(e) => setSelectedJobId(e.target.value)}
          className="h-12 w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-4 text-sm font-medium text-zinc-900 dark:text-zinc-100 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all outline-none"
        >
          {jobs.map((job) => (
            <option key={job.id} value={job.id}>
              {job.title} — {job.location}
            </option>
          ))}
        </select>
        {errors.jobId && <p className="mt-1 text-xs text-red-500 font-medium">{errors.jobId.join(' ')}</p>}
      </div>

      {/* Name + Email */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="fullName" className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
            <User className="h-3.5 w-3.5 text-cyan-500" />
            Full Name *
          </Label>
          <Input
            id="fullName"
            name="fullName"
            placeholder="Jane Doe"
            className="mt-2 h-11 rounded-xl border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 text-sm"
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-500 font-medium">{errors.fullName.join(' ')}</p>}
        </div>

        <div>
          <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
            <Mail className="h-3.5 w-3.5 text-cyan-500" />
            Email Address *
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="jane@email.com"
            className="mt-2 h-11 rounded-xl border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 text-sm"
          />
          {errors.email && <p className="mt-1 text-xs text-red-500 font-medium">{errors.email.join(' ')}</p>}
        </div>
      </div>

      {/* Phone + LinkedIn */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5 text-cyan-500" />
            Phone Number *
          </Label>
          <Input
            id="phone"
            name="phone"
            placeholder="+91 90000 00000"
            className="mt-2 h-11 rounded-xl border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 text-sm"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-500 font-medium">{errors.phone.join(' ')}</p>}
        </div>

        <div>
          <Label htmlFor="linkedin" className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
            <Linkedin className="h-3.5 w-3.5 text-cyan-500" />
            LinkedIn / GitHub URL
          </Label>
          <Input
            id="linkedin"
            name="linkedin"
            placeholder="https://linkedin.com/in/..."
            className="mt-2 h-11 rounded-xl border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 text-sm"
          />
          {errors.linkedin && <p className="mt-1 text-xs text-red-500 font-medium">{errors.linkedin.join(' ')}</p>}
        </div>
      </div>

      {/* Experience Level Pills */}
      <div className="space-y-2">
        <Label className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
          Relevant Engineering Experience
        </Label>
        <div className="flex flex-wrap gap-2 pt-1">
          {experienceLevels.map((exp) => (
            <button
              type="button"
              key={exp}
              onClick={() => setSelectedExp(exp)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                selectedExp === exp
                  ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-md font-bold'
                  : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
              }`}
            >
              {exp}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Drag and Drop Resume Zone */}
      <div className="space-y-2">
        <Label className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
          Resume / CV (PDF or DOCX, Max 10MB) *
        </Label>
        
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          className="hidden"
          onChange={(e) => handleFileChange(e.target.files?.[0])}
        />

        <AnimatePresence mode="wait">
          {!file ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`group cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition-all ${
                isDragging
                  ? 'border-cyan-500 bg-cyan-500/10'
                  : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 hover:border-cyan-500/50 hover:bg-zinc-100/50 dark:hover:bg-zinc-900'
              }`}
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-500 group-hover:scale-110 transition-transform">
                <UploadCloud className="h-6 w-6" />
              </div>
              <p className="mt-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Click to upload <span className="text-zinc-400 font-normal">or drag & drop</span>
              </p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">PDF, DOC, or DOCX up to 10MB</p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="flex items-center justify-between rounded-2xl border border-cyan-500/40 bg-cyan-500/5 dark:bg-cyan-500/10 p-4"
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="truncate text-left">
                  <p className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">{file.name}</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB • Ready
                  </p>
                </div>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setFile(null)}
                className="h-8 w-8 rounded-lg text-zinc-400 hover:text-red-500 hover:bg-red-500/10"
              >
                <X className="h-4 w-4" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
        <input type="hidden" name="resumeName" value={file?.name || ''} />
      </div>

      {/* Pitch Textarea */}
      <div>
        <Label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
          Why are you a great fit for CloudMirai? *
        </Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Highlight relevant projects, architectures you've built, or tools you master..."
          className="mt-2 min-h-[120px] rounded-2xl border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 text-sm leading-relaxed"
        />
        {errors.message && <p className="mt-1 text-xs text-red-500 font-medium">{errors.message.join(' ')}</p>}
      </div>

      {/* Consent Checkbox */}
      <div>
        <label className="flex items-start gap-3 cursor-pointer text-xs text-zinc-600 dark:text-zinc-400">
          <input
            type="checkbox"
            name="consent"
            className="mt-0.5 h-4 w-4 rounded border-zinc-300 dark:border-zinc-800 text-cyan-500 focus:ring-cyan-500/20"
          />
          <span>I consent to CloudMirai storing my details for career evaluation and recruitment contact.</span>
        </label>
        {errors.consent && <p className="mt-1 text-xs text-red-500 font-medium">{errors.consent.join(' ')}</p>}
      </div>

      {/* Submit Button & Trust Note */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Button
          type="submit"
          disabled={isPending}
          size="lg"
          className="w-full sm:w-auto h-12 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-blue-500 transition-all"
        >
          {isPending ? (
            <span className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting Profile...</span>
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Send className="h-4 w-4" />
              <span>Submit Application</span>
            </span>
          )}
        </Button>

        <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
          <ShieldCheck className="h-4 w-4 text-cyan-500 shrink-0" />
          <span>Strict privacy guaranteed</span>
        </div>
      </div>
    </form>
  );
}