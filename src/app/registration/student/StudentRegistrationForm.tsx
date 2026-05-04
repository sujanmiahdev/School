'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, AlertCircle, ChevronDown } from 'lucide-react';

// Schema
const studentSchema = z
  .object({
    fullName: z.string().min(3),
    dob: z.string().min(1),
    motherName: z.string().min(3),
    fatherName: z.string().min(3),
    studentId: z.string().min(1),
    phone: z.string().regex(/^01[3-9]\d{8}$/),
    studentClass: z.string().min(1),
    group: z.string().min(1),
    passingYear: z.string().min(1),
    bloodGroup: z.string().optional(),
    password: z.string().min(6),
    confirmPassword: z.string().min(1),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

type StudentForm = z.infer<typeof studentSchema>;

export default function StudentRegistrationForm() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedClass, setSelectedClass] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [years, setYears] = useState<number[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, touchedFields },
  } = useForm<StudentForm>({
    resolver: zodResolver(studentSchema),
    mode: 'onChange',
  });

  useEffect(() => {
    setYears(Array.from({ length: 50 }, (_, i) => new Date().getFullYear() - i));
  }, []);

  const classGroups: Record<string, string[]> = {
    '1': ['A', 'B'],
    '2': ['A', 'B'],
    '3': ['A', 'B'],
    '4': ['A', 'B'],
    '5': ['A', 'B'],
    '6': ['A', 'B'],
    '7': ['A', 'B'],
    '8': ['A', 'B'],
    '9': ['Science', 'Commerce', 'Arts'],
    '10': ['Science', 'Commerce', 'Arts'],
    '11': ['Science', 'Commerce', 'Arts'],
    '12': ['Science', 'Commerce', 'Arts'],
  };

  const groups = selectedClass ? classGroups[selectedClass] : [];

  const handleFileChange = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => setPreviewUrl(reader.result as string);
    reader.readAsDataURL(file);
  };

  const onSubmit = (data: StudentForm) => {
    const payload = {
      ...data,
      profilePicture: previewUrl,
    };

    console.log('FORM DATA:', payload);
    alert('Form submitted (check console)');
  };

  const InputStatusIcon = ({ field }: { field: keyof StudentForm }) => {
    if (!touchedFields[field]) return null;

    return errors[field] ? (
      <AlertCircle className="w-5 h-5 text-red-600 ml-2" />
    ) : (
      <CheckCircle2 className="w-5 h-5 text-green-600 ml-2" />
    );
  };

  const inputClass = 'mt-1 w-full border p-2 rounded-lg h-11';

  const handleReset = () => {
    if (!confirm('Clear all?')) return;
    reset();
    setSelectedClass('');
    setPreviewUrl(null);
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Full Name */}
          <div>
            <label>Full Name</label>
            <input {...register('fullName')} className={inputClass} />
            <InputStatusIcon field="fullName" />
            {errors.fullName && <p className="text-red-500">{errors.fullName.message}</p>}
          </div>

          {/* Father */}
          <div>
            <label>Father Name</label>
            <input {...register('fatherName')} className={inputClass} />
          </div>

          {/* Mother */}
          <div>
            <label>Mother Name</label>
            <input {...register('motherName')} className={inputClass} />
          </div>

          {/* DOB */}
          <div>
            <label>DOB</label>
            <input type="date" {...register('dob')} className={inputClass} />
          </div>

          {/* Phone */}
          <div>
            <label>Phone</label>
            <input {...register('phone')} className={inputClass} />
          </div>

          {/* Class */}
          <div>
            <label>Class</label>
            <select
              {...register('studentClass')}
              value={selectedClass}
              onChange={(e) => {
                setSelectedClass(e.target.value);
                setValue('studentClass', e.target.value);
              }}
              className={inputClass}
            >
              <option value="">Select</option>
              {Object.keys(classGroups).map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Group */}
          <div>
            <label>Group</label>
            <select {...register('group')} className={inputClass}>
              <option value="">Select</option>
              {groups.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </div>

          {/* Year */}
          <div>
            <label>Year</label>
            <select {...register('passingYear')} className={inputClass}>
              <option value="">Select</option>
              {years.map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </div>

          {/* Password */}
          <div>
            <label>Password</label>
            <input type="password" {...register('password')} className={inputClass} />
          </div>

          {/* Confirm */}
          <div>
            <label>Confirm Password</label>
            <input type="password" {...register('confirmPassword')} className={inputClass} />
          </div>
        </div>

        {/* Profile */}
        <div>
          <div
            onClick={() => fileInputRef.current?.click()}
            className="h-40 border-dashed border flex items-center justify-center cursor-pointer"
          >
            {previewUrl ? (
              <img src={previewUrl} className="h-full" />
            ) : (
              'Upload Image'
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            hidden
            onChange={(e) => e.target.files && handleFileChange(e.target.files[0])}
          />
        </div>

        {/* Buttons */}
        <button className="w-full bg-blue-600 text-white py-3 rounded">
          Submit
        </button>

        <button type="button" onClick={handleReset} className="w-full bg-red-500 text-white py-3 rounded">
          Clear
        </button>

      </form>
    </div>
  );
}