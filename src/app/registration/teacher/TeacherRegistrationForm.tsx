'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

export default function TeacherRegistrationForm() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // --- State ---
  const [fullName, setFullName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [motherName, setMotherName] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [nid, setNid] = useState('');
  const [maritalStatus, setMaritalStatus] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [presentAddress, setPresentAddress] = useState('');
  const [permanentAddress, setPermanentAddress] = useState('');
  const [degree, setDegree] = useState('');
  const [subjectMajor, setSubjectMajor] = useState('');
  const [institution, setInstitution] = useState('');
  const [passingYear, setPassingYear] = useState('');
  const [cgpa, setCgpa] = useState('');
  const [teacherId] = useState(() => 'TCH' + Date.now());
  const [designation, setDesignation] = useState('');
  const [department, setDepartment] = useState('');
  const [experience, setExperience] = useState('');
  const [joiningDate, setJoiningDate] = useState('');
  const [skills, setSkills] = useState('');
  const [publications, setPublications] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [profileFile, setProfileFile] = useState<File | null>(null);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const years = Array.from(
    { length: 50 },
    (_, i) => new Date().getFullYear() - i
  );

  const inputClass =
    'mt-1 w-full rounded-lg border p-2 h-11 focus:outline-none focus:ring-2 focus:ring-blue-400';

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
    });
  };

  // ---------------- SUBMIT (NO API) ----------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError(null);
    setMessage(null);
    setErrors({});

    const requiredFields = [
      { key: 'fullName', value: fullName },
      { key: 'gender', value: gender },
      { key: 'fatherName', value: fatherName },
      { key: 'phone', value: phone },
      { key: 'email', value: email },
      { key: 'department', value: department },
      { key: 'subjectMajor', value: subjectMajor },
      { key: 'passingYear', value: passingYear },
      { key: 'designation', value: designation },
      { key: 'degree', value: degree },
      { key: 'dob', value: dob },
      { key: 'joiningDate', value: joiningDate },
      { key: 'institution', value: institution },
      { key: 'emergencyName', value: emergencyName },
      { key: 'emergencyPhone', value: emergencyPhone },
      { key: 'password', value: password },
      { key: 'confirmPassword', value: confirmPassword },
    ];

    const newErrors: Record<string, string> = {};

    requiredFields.forEach((f) => {
      if (!f.value) newErrors[f.key] = 'Required field';
    });

    if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords don't match";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    try {
      let base64Image: string | null = null;

      if (profileFile) {
        base64Image = await convertToBase64(profileFile);
      }

      // ❌ API removed → just preview/log
      console.log('FORM DATA:', {
        fullName,
        fatherName,
        motherName,
        dob,
        gender,
        nid,
        maritalStatus,
        phone,
        email,
        presentAddress,
        permanentAddress,
        degree,
        subjectMajor,
        institution,
        passingYear,
        cgpa,
        teacherId,
        designation,
        department,
        experience,
        joiningDate,
        skills,
        publications,
        bloodGroup,
        emergencyName,
        emergencyPhone,
        password,
        profilePicture: base64Image,
      });

      setMessage('Form validated successfully (No API mode)');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleProfileClick = () => fileInputRef.current?.click();

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files?.[0]) {
      setProfileFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4">
      <form onSubmit={handleSubmit} className="space-y-6">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Column 1 */}
          <div className="space-y-4">
            <input className={inputClass} placeholder="Full Name" value={fullName} onChange={e => setFullName(e.target.value)} />
            <input className={inputClass} placeholder="Father Name" value={fatherName} onChange={e => setFatherName(e.target.value)} />
            <input className={inputClass} placeholder="Mother Name" value={motherName} onChange={e => setMotherName(e.target.value)} />
            <input className={inputClass} placeholder="NID" value={nid} onChange={e => setNid(e.target.value)} />
            <input className={inputClass} placeholder="Present Address" value={presentAddress} onChange={e => setPresentAddress(e.target.value)} />
          </div>

          {/* Column 2 */}
          <div className="space-y-4">
            <select className={inputClass} value={gender} onChange={e => setGender(e.target.value)}>
              <option value="">Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>

            <input className={inputClass} placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} />
            <input className={inputClass} placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <input className={inputClass} placeholder="Department" value={department} onChange={e => setDepartment(e.target.value)} />
            <input className={inputClass} placeholder="Subject Major" value={subjectMajor} onChange={e => setSubjectMajor(e.target.value)} />
          </div>

          {/* Column 3 */}
          <div className="space-y-4">
            <input type="date" className={inputClass} value={dob} onChange={e => setDob(e.target.value)} />
            <input type="date" className={inputClass} value={joiningDate} onChange={e => setJoiningDate(e.target.value)} />
            <input className={inputClass} placeholder="Institution" value={institution} onChange={e => setInstitution(e.target.value)} />
            <input type="password" className={inputClass} placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
            <input type="password" className={inputClass} placeholder="Confirm Password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
          </div>

        </div>

        {/* Profile */}
        <div
          onClick={handleProfileClick}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className="border-2 border-dashed h-32 flex items-center justify-center cursor-pointer"
        >
          {profileFile ? profileFile.name : 'Upload Profile Picture'}
        </div>

        {/* Messages */}
        {error && <p className="text-red-600">{error}</p>}
        {message && <p className="text-green-600">{message}</p>}

        {/* Submit */}
        <button
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg"
        >
          {loading ? 'Processing...' : 'Submit'}
        </button>
      </form>
    </div>
  );
}