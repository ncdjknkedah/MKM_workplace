import { useState, ChangeEvent, Dispatch, SetStateAction } from 'react';
import { UserData } from '../types';
import { UserCheck, CreditCard, Mail, Briefcase, Building2, MapPin, CheckCircle } from 'lucide-react';

interface RegistrationFormProps {
  userData: UserData;
  setUserData: Dispatch<SetStateAction<UserData>>;
}

export default function RegistrationForm({ userData, setUserData }: RegistrationFormProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const formatIC = (inputVal: string) => {
    const digits = inputVal.replace(/\D/g, '');
    let formatted = '';
    if (digits.length > 6) {
      formatted += digits.substring(0, 6) + '-';
    } else {
      formatted += digits;
    }
    if (digits.length > 8) {
      formatted += digits.substring(6, 8) + '-';
    } else if (digits.length > 6) {
      formatted += digits.substring(6);
    }
    if (digits.length > 8) {
      formatted += digits.substring(8, 12);
    }
    return formatted;
  };

  const handleChange = (field: keyof UserData, value: string) => {
    let finalValue = value;
    if (field === 'ic') {
      finalValue = formatIC(value);
    }

    setUserData((prev) => ({
      ...prev,
      [field]: finalValue
    }));

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-md border border-slate-200 p-6 md:p-8 rounded-3xl shadow-xl max-w-3xl mx-auto space-y-6">
      <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-slate-900 font-serif flex items-center gap-2">
            <UserCheck className="w-6 h-6 text-teal-600" />
            Maklumat Pendaftaran Peserta
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Data ini akan digunakan untuk rekod LDP/PTJ dan persijilan rasmi Jabatan Kesihatan Negeri Kedah.
          </p>
        </div>
        {userData.nama && userData.ic.length === 14 && (
          <span className="hidden sm:inline-flex items-center gap-1 text-xs font-bold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            Lengkap
          </span>
        )}
      </div>

      <form className="space-y-5">
        {/* Nama Penuh */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
            Nama Penuh (Seperti Kad Pengenalan) <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              value={userData.nama}
              onChange={(e: ChangeEvent<HTMLInputElement>) => handleChange('nama', e.target.value)}
              placeholder="Contoh: Dr. Nurul Huda Binti Ahmad"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
              required
            />
            <UserCheck className="w-5 h-5 text-slate-400 absolute left-3 top-3.5" />
          </div>
          {errors.nama && <p className="text-xs text-rose-500 mt-1">{errors.nama}</p>}
        </div>

        {/* IC & Email Grid */}
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              No. Kad Pengenalan <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                maxLength={14}
                value={userData.ic}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleChange('ic', e.target.value)}
                placeholder="880101-02-5555"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 font-mono transition"
                required
              />
              <CreditCard className="w-5 h-5 text-slate-400 absolute left-3 top-3.5" />
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Format auto: XXXXXX-XX-XXXX</p>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              E-mel Rasmi / Peribadi <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <input
                type="email"
                value={userData.email}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleChange('email', e.target.value)}
                placeholder="nama@moh.gov.my"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                required
              />
              <Mail className="w-5 h-5 text-slate-400 absolute left-3 top-3.5" />
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Sijil PDF akan dihantar ke e-mel ini</p>
          </div>
        </div>

        {/* Jawatan & Fasiliti Grid */}
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Jawatan <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                value={userData.jawatan}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleChange('jawatan', e.target.value)}
                placeholder="Pegawai Perubatan / Jururawat / PPK"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                required
              />
              <Briefcase className="w-5 h-5 text-slate-400 absolute left-3 top-3.5" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Nama Fasiliti / Tempat Bertugas <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                value={userData.jabatan}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleChange('jabatan', e.target.value)}
                placeholder="KK Kupang / Hospital Yan / PKD Langgar"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                required
              />
              <Building2 className="w-5 h-5 text-slate-400 absolute left-3 top-3.5" />
            </div>
          </div>
        </div>

        {/* Daerah */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
            Daerah Bertugas <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              value={userData.daerah}
              onChange={(e: ChangeEvent<HTMLInputElement>) => handleChange('daerah', e.target.value)}
              placeholder="Kota Setar / Baling / Sik / Kulim / Langkawi"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
              required
            />
            <MapPin className="w-5 h-5 text-slate-400 absolute left-3 top-3.5" />
          </div>
        </div>
      </form>
    </div>
  );
}
