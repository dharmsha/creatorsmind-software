"use client";
import { useFormStatus } from "react-dom";

export default function ContactButton() {
  const { pending } = useFormStatus();

  return (
    <button 
      type="submit" 
      disabled={pending}
      className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest transition-all duration-500 ${
        pending 
        ? "bg-gray-800 text-gray-500 cursor-not-allowed" 
        : "bg-white text-black hover:bg-indigo-500 hover:text-white shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-indigo-500/40"
      }`}
    >
      {pending ? "Sending..." : "Send Message"}
    </button>
  );
}