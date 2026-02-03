import { useState } from "react";
import { useForm } from "react-hook-form";
import { Check } from "lucide-react";

interface DemoFormData {
  name: string;
  company: string;
  phone: string;
  module: string;
}

interface DemoFormProps {
  preSelectedModule?: string;
}

export function DemoForm({ preSelectedModule }: DemoFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DemoFormData>({
    defaultValues: {
      module: preSelectedModule || "",
    },
  });

  const onSubmit = (data: DemoFormData) => {
    console.log("Demo request:", data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
          <Check className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-xl font-semibold text-[var(--rama-charcoal)] mb-2">
          Request Received!
        </h3>
        <p className="text-gray-600">
          We'll contact you within 24 hours to schedule your demo.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-[var(--rama-charcoal)] mb-1">
          Your Name *
        </label>
        <input
          {...register("name", { required: "Name is required" })}
          type="text"
          id="name"
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--rama-teal)] focus:border-transparent outline-none transition-all"
          placeholder="Enter your full name"
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="company" className="block text-sm font-medium text-[var(--rama-charcoal)] mb-1">
          Company *
        </label>
        <input
          {...register("company", { required: "Company is required" })}
          type="text"
          id="company"
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--rama-teal)] focus:border-transparent outline-none transition-all"
          placeholder="Your company name"
        />
        {errors.company && (
          <p className="text-red-500 text-sm mt-1">{errors.company.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-[var(--rama-charcoal)] mb-1">
          Phone *
        </label>
        <input
          {...register("phone", { required: "Phone is required" })}
          type="tel"
          id="phone"
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--rama-teal)] focus:border-transparent outline-none transition-all"
          placeholder="0993813229"
        />
        {errors.phone && (
          <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="module" className="block text-sm font-medium text-[var(--rama-charcoal)] mb-1">
          What module are you interested in? *
        </label>
        <select
          {...register("module", { required: "Please select a module" })}
          id="module"
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--rama-teal)] focus:border-transparent outline-none transition-all bg-white"
        >
          <option value="">Select a module...</option>
          <option value="ecx">ECX & Contracts</option>
          <option value="cash">Cash Management</option>
          <option value="warehouse">Warehouse & Cleaning</option>
          <option value="fleet">Fleet & Trips</option>
          <option value="full">Full System</option>
        </select>
        {errors.module && (
          <p className="text-red-500 text-sm mt-1">{errors.module.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-[var(--rama-gold)] text-white px-6 py-3 rounded-lg hover:bg-[var(--rama-gold-dark)] transition-colors shadow-md hover:shadow-lg font-medium"
      >
        Request Demo
      </button>
    </form>
  );
}
