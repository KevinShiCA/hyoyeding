import { useState } from "react";
import { supabase } from "../supabase/client";
import Select, { type MultiValue } from "react-select";
import "./BookingPage.css";
import { BeatLoader } from "react-spinners";

export type BookingRequest = {
  name: string;
  email: string;
  phone_number: string;
  instagram_handle?: string;
  wedding_date_time?: Date;
  ready_by_time?: string;
  getting_ready_location?: string;
  services?: string[];
  additional_notes?: string;
  created_at: Date;
  completed_at?: Date;
  deleted_at?: Date;
};

const SERVICES_OPTIONS = [
  "Bride Hair, Makeup, Body Glow",
  "Groom Hair & Makeup",
  "Bridesmaid Hair & Makeup",
  "Mother's Hair & Makeup",
  "Father's Hair & Makeup",
  "On-Site Look Change",
  "Pop-In Touch-Up",
  "Hair & Makeup Trial",
  "Special Occasion Glam",
].map((s) => ({ label: s, value: s }));

function isValidEmail(email: string): boolean {
  // Basic email regex pattern
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

export default function BookingPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone_number: "",
    instagram_handle: "",
    wedding_date_time: "",
    ready_by_time: "",
    getting_ready_location: "",
    services: [] as string[],
    additional_notes: "",
  });

  const [formErrors, setFormErrors] = useState<
    Partial<{ [K in keyof BookingRequest]: string }>
  >({});

  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleServicesChange = (
    selected: MultiValue<{ label: string; value: string }>
  ) => {
    setForm((prev) => ({ ...prev, services: selected.map((s) => s.value) }));
  };

  const validateForm = () => {
    const newFormErrors: Partial<{ [K in keyof BookingRequest]: string }> = {};

    if (form.name.trim().length === 0) {
      newFormErrors.name = "Please enter your full name";
    }

    if (form.email.trim().length === 0) {
      newFormErrors.email = "Please enter your email";
    } else if (!isValidEmail(form.email)) {
      newFormErrors.email = "Please enter a valid email";
    }

    if (form.phone_number.trim().length === 0) {
      newFormErrors.phone_number = "Please enter your phone number";
    }

    setFormErrors(newFormErrors);

    return Object.keys(newFormErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
      return;
    }

    setSubmitLoading(true);
    setSubmitSuccess(false);
    setSubmitError(false);

    const booking: BookingRequest = {
      ...form,
      wedding_date_time: form.wedding_date_time
        ? new Date(form.wedding_date_time)
        : undefined,
      ready_by_time: form.ready_by_time || undefined,
      services: form.services,
      created_at: new Date(),
    };

    const { error } = await supabase.from("bookings").insert([booking]);

    if (error) {
      setSubmitError(true);
    } else {
      setSubmitSuccess(true);
      setForm({
        name: "",
        email: "",
        phone_number: "",
        instagram_handle: "",
        wedding_date_time: "",
        ready_by_time: "",
        getting_ready_location: "",
        services: [],
        additional_notes: "",
      });
    }

    setSubmitLoading(false);
  };

  return (
    <div className="booking-page">
      <h1>Book Your Appointment</h1>

      <p className="intro">
        Fill out the form below to request your personalized bridal or event
        styling session. Hyoye will get back to you via email as soon as
        possible!
      </p>

      <form className="booking-form" onSubmit={handleSubmit}>
        <label>
          Full name *
          <input
            type="text"
            name="name"
            placeholder="Jane Bride"
            value={form.name}
            onChange={handleChange}
          />
          {formErrors.name && (
            <span className="field-error">{formErrors.name}</span>
          )}
        </label>

        <label>
          Email *
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
          />
          {formErrors.email && (
            <span className="field-error">{formErrors.email}</span>
          )}
        </label>

        <label>
          Phone number *
          <input
            type="tel"
            name="phone_number"
            placeholder="403-123-4567"
            value={form.phone_number}
            onChange={handleChange}
          />
          {formErrors.phone_number && (
            <span className="field-error">{formErrors.phone_number}</span>
          )}
        </label>

        <label>
          Instagram handle
          <input
            type="text"
            name="instagram_handle"
            placeholder="@bridetobe"
            value={form.instagram_handle}
            onChange={handleChange}
          />
          <span className="field-note">
            Optional, so we can connect your inquiry with your inspiration
            photos
          </span>
        </label>

        <label>
          Wedding date & time
          <input
            type="datetime-local"
            name="wedding_date_time"
            value={form.wedding_date_time}
            onChange={handleChange}
          />
          <span className="field-note">The day and time of your ceremony</span>
        </label>

        <label>
          Ready by time
          <input
            type="time"
            name="ready_by_time"
            value={form.ready_by_time}
            onChange={handleChange}
          />
          <span className="field-note">
            Time you'd like to be ready by on your special day
          </span>
        </label>

        <label>
          Getting ready location
          <input
            type="text"
            name="getting_ready_location"
            placeholder="A beautiful venue"
            value={form.getting_ready_location}
            onChange={handleChange}
          />
          <span className="field-note">
            Where you'll get your hair and makeup done the morning of
          </span>
        </label>

        <label>
          Services
          <Select
            isMulti
            options={SERVICES_OPTIONS}
            value={SERVICES_OPTIONS.filter((s) =>
              form.services.includes(s.value)
            )}
            onChange={handleServicesChange}
            placeholder="Select services"
            styles={{
              control: (base) => ({
                ...base,
                marginTop: "0.4rem",
                borderRadius: "0.4rem",
                border: "1px solid #ccc",
                fontWeight: 400,
                fontSize: "0.9rem",
                padding: "0.2rem 0.2rem",
              }),
              menuList: (base) => ({
                ...base,
                fontWeight: 400,
                fontSize: "0.9rem",
              }),
            }}
          />
          <span className="field-note">Select all that apply</span>
        </label>

        <label>
          Additional Notes
          <textarea
            name="additional_notes"
            placeholder="Anything Hyoye can do to make your day extra special"
            value={form.additional_notes}
            onChange={handleChange}
          />
        </label>

        <button type="submit" disabled={submitLoading}>
          {submitLoading ? <BeatLoader size={8} /> : "Submit Booking"}
        </button>

        {submitSuccess && (
          <p className="success-msg">
            🎉 Booking submitted! Hyoye will reach out to you as soon as
            possible.
          </p>
        )}
        {submitError && (
          <p className="error-msg">
            😞 Something went wrong. Please try again, or contact Hyoye directly
            at hyoyeding@gmail.com.
          </p>
        )}
      </form>
    </div>
  );
}
