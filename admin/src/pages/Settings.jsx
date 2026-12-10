
import React, { useEffect, useState } from "react";
import {
  UserRound,
  Save,
  CheckCircle2,
  AlertCircle,
  Settings as SettingsIcon,
  ShieldCheck,
  Mail,
} from "lucide-react";

import { FormField } from "../components/forms/FormField";
import { useAuth } from "../context/AuthContext";
import { authApi } from "../api/apiClient";

function FeedbackMessage({ type, message }) {
  if (!message) return null;

  const isSuccess = type === "success";

  return (
    <div
      role="status"
      className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${
        isSuccess
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-red-200 bg-red-50 text-red-600"
      }`}
    >
      {isSuccess ? (
        <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
      ) : (
        <AlertCircle size={18} className="mt-0.5 shrink-0" />
      )}

      <span>{message}</span>
    </div>
  );
}

function SectionHeader({ icon: Icon, title, description }) {
  return (
    <div className="mb-7 flex items-start gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
        <Icon size={22} />
      </div>

      <div>
        <h2 className="text-lg font-bold text-slate-900">
          {title}
        </h2>

        <p className="mt-1 text-sm leading-6 text-slate-500">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function Setting() {
  const { user,setUser } = useAuth();
   console.log(user.id);
  const [email, setEmail] = useState(user?.email ?? "");
  const [profileLoading, setProfileLoading] = useState(false);

  const [feedback, setFeedback] = useState({
    type: "",
    message: "",
  });

  // Keep the email synchronized when the authenticated user loads.
  useEffect(() => {
    if (user?.email) {
      setEmail(user.email);
    }
  }, [user?.email]);

  const handleEmailChange = (event) => {
    setEmail(event.target.value);

    setFeedback({
      type: "",
      message: "",
    });
  };

  const handleProfileSubmit = async (event) => {
    event.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setFeedback({
        type: "error",
        message: "Email address is required.",
      });
      return;
    }

    if (normalizedEmail === user?.email?.toLowerCase()) {
      setFeedback({
        type: "error",
        message: "You haven't made any email changes.",
      });
      return;
    }

    setProfileLoading(true);

    setFeedback({
      type: "",
      message: "",
    });

    try {
      // Uses your existing API:
      // PATCH /admin/profile-update
      const res=await authApi.updateProfile(user?.id, normalizedEmail);
      console.log(res);

      setEmail(res.data.data.admin.email);
     
      
      setFeedback({
        type: "success",
        message: res.data.message,
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error.response?.data?.message ||
          error.message ||
          "Unable to update your email. Please try again.",
      });
    } finally {
      setProfileLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />

          <p className="text-sm font-medium text-slate-600">
            Loading your settings...
          </p>
        </div>
      </div>
    );
  }

  const fullName =
    [user.firstName, user.lastName].filter(Boolean).join(" ") ||
    "Your Account";

  const initials = fullName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl space-y-8">
        {/* Page heading */}
        <header className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-indigo-600">
            <SettingsIcon size={17} />
            Account management
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Settings
          </h1>

          <p className="max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Manage your account information and settings.
          </p>
        </header>

        {/* Account summary */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-xl font-bold text-white shadow-sm">
              {initials}
            </div>

            <div className="min-w-0">
              <h2 className="truncate text-lg font-bold text-slate-900">
                {fullName}
              </h2>

              <p className="mt-1 truncate text-sm text-slate-500">
                {user.email}
              </p>

              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                <ShieldCheck size={14} />
                {user.role || "User"}
              </div>
            </div>
          </div>
        </section>

        {/* Email settings */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <SectionHeader
            icon={UserRound}
            title="Personal information"
            description="Update your email address associated with your account."
          />

          <form onSubmit={handleProfileSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
              <FormField
                label="Email address"
                name="email"
                type="email"
                value={email}
                onChange={handleEmailChange}
                placeholder="you@example.com"
                required
              />

              <FormField
                label="Account role"
                name="role"
                value={user.role ?? "User"}
                disabled
                helperText="Your role is managed by an administrator."
              />
            </div>

            <FeedbackMessage
              type={feedback.type}
              message={feedback.message}
            />

            <div className="flex justify-end border-t border-slate-100 pt-5">
              <button
                type="submit"
                disabled={profileLoading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <Save size={17} />

                {profileLoading ? "Saving changes..." : "Save changes"}
              </button>
            </div>
          </form>
        </section>

        {/* Password section - coming later */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <SectionHeader
            icon={Mail}
            title="Password & security"
            description="Password management will be available here."
          />

          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-5">
            <p className="text-sm leading-6 text-slate-500">
              Password changing is not enabled in this version of
              Settings.
            </p>
          </div>
        </section>

        <footer className="pb-4 text-center text-xs text-slate-400">
          Keep your account information up to date.
        </footer>
      </div>
    </main>
  );
}
