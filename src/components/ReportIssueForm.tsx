"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ImagePlus, CheckCircle, AlertCircle, Send } from "lucide-react";
import imageCompression from 'browser-image-compression';
import { useLocalization } from "@/lib/useLocalization";

export default function ReportIssueForm() {
  const { t } = useLocalization();
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [category, setCategory] = useState("Garbage Dump");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const originalFile = e.target.files[0];

      // Early preview for better UX
      setPhotoPreview(URL.createObjectURL(originalFile));

      const options = {
        maxSizeMB: 1, // Compress to under 1MB for fast uploads
        maxWidthOrHeight: 1280,
        useWebWorker: true,
      };

      try {
        const compressedFile = await imageCompression(originalFile, options);
        setPhoto(compressedFile);
        // We could log savings here if we wanted
        // console.log(`Compressed from ${ originalFile.size / 1024 / 1024 } MB to ${ compressedFile.size / 1024 / 1024 } MB`);
      } catch (error) {
        console.error("Error compressing image:", error);
        // Fallback to original if compression fails
        setPhoto(originalFile);
      }
    }
  };

  const captureLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          setMessage({ type: "success", text: t.form.locationSuccess });
        },
        (error) => {
          console.error("Error capturing location:", error);
          setMessage({ type: "error", text: t.form.locationError });
        }
      );
    } else {
      setMessage({ type: "error", text: t.form.geolocationNotSupported });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photo || !location) {
      setMessage({ type: "error", text: t.form.validationError });
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    try {
      const formData = new FormData();
      formData.append("photo", photo);
      formData.append("category", category);
      formData.append("description", description);
      formData.append("lat", location.lat.toString());
      formData.append("lng", location.lng.toString());

      const res = await fetch("/api/reports", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setMessage({ type: "success", text: t.form.reportSuccess });
        setPhoto(null);
        setPhotoPreview(null);
        setCategory("Garbage Dump");
        setDescription("");
        setLocation(null);
      } else {
        throw new Error("Failed");
      }
    } catch (error) {
      setMessage({ type: "error", text: t.form.submitError });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setMessage(null), 5000);
    }
  };

  return (
    <div className="w-full glass-card rounded-3xl p-6 md:p-10 shadow-xl border border-white/40 dark:border-slate-700/50 relative overflow-hidden">

      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={`absolute top - 4 left - 4 right - 4 p - 4 flex items - center gap - 3 rounded - 2xl z - 20 shadow - lg ${message.type === 'success'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-900/50 dark:border-emerald-800 dark:text-emerald-300'
                : 'bg-red-50 text-red-700 border border-red-200 dark:bg-red-900/50 dark:border-red-800 dark:text-red-300'
              } `}
          >
            {message.type === 'success' ? <CheckCircle className="w-5 h-5 flex-shrink-0" /> : <AlertCircle className="w-5 h-5 flex-shrink-0" />}
            <span className="font-medium text-sm">{message.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} className="space-y-6 mt-2 relative z-10">

        {/* Photo Upload */}
        <div className="group relative">
          <label className="flex flex-col items-center justify-center w-full min-h-[220px] rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-600 bg-slate-50/50 dark:bg-slate-800/50 hover:bg-brand-50 hover:border-brand-500 dark:hover:bg-slate-700 transition-all cursor-pointer overflow-hidden">
            {photoPreview ? (
              <img src={photoPreview} alt="Preview" className="w-full h-full object-cover absolute inset-0" />
            ) : (
              <div className="flex flex-col items-center justify-center py-6 text-slate-500 group-hover:text-brand-600 dark:text-slate-400">
                <div className="p-4 rounded-full bg-slate-100 dark:bg-slate-700 mb-3 group-hover:scale-110 transition-transform">
                  <ImagePlus className="w-8 h-8" />
                </div>
                <p className="font-semibold">{t.form.uploadPhoto}</p>
                <p className="text-xs mt-1">{t.form.uploadFormat}</p>
              </div>
            )}
            <input type="file" className="hidden" accept="image/*" onChange={handlePhotoChange} />
          </label>
        </div>

        {/* Location & Category Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={captureLocation}
            className={`w - full flex items - center justify - center gap - 2 px - 4 py - 3.5 rounded - xl text - sm font - semibold transition - all border ${location
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-900/30 dark:border-emerald-800 dark:text-emerald-400'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700'
              } `}
          >
            {location ? <CheckCircle className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
            {location ? t.form.btnExtracted : t.form.btnCapture}
          </button>

          <div className="relative">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full appearance-none px-4 py-3.5 bg-white border border-slate-200 text-slate-900 text-sm font-medium rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 dark:bg-slate-800 dark:border-slate-700 dark:text-white transition-all shadow-sm"
            >
              <option value="Garbage Dump">{t.form.catGarbage}</option>
              <option value="Pothole">{t.form.catPothole}</option>
              <option value="Stagnant Water">{t.form.catStagnant}</option>
              <option value="Streetlight Outage">{t.form.catLight}</option>
              <option value="Animal Carcass">{t.form.catAnimal}</option>
              <option value="Other">{t.form.catOther}</option>
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-slate-200 text-slate-900 text-sm rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 dark:bg-slate-800 dark:border-slate-700 dark:text-white transition-all shadow-sm resize-none"
            placeholder={t.form.placeholderText}
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full relative flex items-center justify-center gap-2 py-4 rounded-xl text-white font-bold bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 transition-all shadow-lg shadow-brand-500/30 overflow-hidden group disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <span className="animate-pulse">{t.form.btnSubmitting}</span>
          ) : (
            <>
              <span>{t.form.btnSubmit}</span>
              <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
