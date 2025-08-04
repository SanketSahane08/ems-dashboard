"use client";
import { useState } from "react";
import {
  IdCard,
  CreditCard,
  Globe,
  Banknote,
  GraduationCap,
  UploadCloud,
} from "lucide-react";

export default function UploadDocument() {
  const [documents, setDocuments] = useState({
    aadhar: null,
    pan: null,
    passport: null,
    bank: null,
    degree: null,
  });

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setDocuments((prev) => ({ ...prev, [name]: files[0] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { aadhar, pan, bank, degree } = documents;

    if (!aadhar || !pan || !bank || !degree) {
      alert("Please upload all required documents.");
      return;
    }

    const formData = new FormData();
    Object.entries(documents).forEach(([key, file]) => {
      if (file) formData.append(key, file);
    });

    console.log("Documents submitted:", documents);
    // TODO: send formData to backend
  };

  const fileLabel = (label, required = false) =>
    `${label} ${required ? "*" : "(optional)"}`;

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg max-w-3xl mx-auto mt-10 border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <UploadCloud className="w-6 h-6 text-blue-600" />
        Upload Employee Documents
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Aadhar Card */}
        <FormField
          label="Aadhar Card"
          name="aadhar"
          Icon={IdCard}
          value={documents.aadhar}
          handleChange={handleFileChange}
          required
        />

        {/* PAN Card */}
        <FormField
          label="PAN Card"
          name="pan"
          Icon={CreditCard}
          value={documents.pan}
          handleChange={handleFileChange}
          required
        />

        {/* Passport */}
        <FormField
          label="Passport"
          name="passport"
          Icon={Globe}
          value={documents.passport}
          handleChange={handleFileChange}
        />

        {/* Bank Document */}
        <FormField
          label="Bank Document"
          name="bank"
          Icon={Banknote}
          value={documents.bank}
          handleChange={handleFileChange}
          required
        />

        {/* Degree Certificate */}
        <FormField
          label="Recent Degree Certificate"
          name="degree"
          Icon={GraduationCap}
          value={documents.degree}
          handleChange={handleFileChange}
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white w-full py-3 rounded-lg hover:bg-blue-700 font-semibold transition duration-200"
        >
          Submit Documents
        </button>
      </form>
    </div>
  );
}

function FormField({ label, name, Icon, value, handleChange, required = false }) {
  return (
    <div>
      <label className="block mb-1 font-semibold text-gray-700">
        <div className="flex items-center gap-2">
          <Icon className="w-5 h-5 text-blue-500" />
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </div>
      </label>

      <input
        type="file"
        name={name}
        onChange={handleChange}
        required={required}
        accept=".pdf,.jpg,.jpeg,.png"
        className="block w-full text-gray-800 border border-gray-300 rounded-md py-2 px-4 file:border-0 file:py-2 file:px-4 file:bg-blue-50 file:text-blue-700 file:font-semibold hover:file:bg-blue-100"
      />

      {value && (
        <p className="text-sm text-gray-600 mt-1">Selected: {value.name}</p>
      )}
    </div>
  );
}
