import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", company: "", message: "" });
  const [status, setStatus] = useState(null);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2)
      e.name = "Name must be at least 2 characters.";
    else if (form.name.trim().length > 50)
      e.name = "Name must be under 50 characters.";

    if (form.phone && form.phone.trim().length > 15)
      e.phone = "Phone number must be under 15 digits.";

    if (!form.email.trim())
      e.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email))
      e.email = "Enter a valid email address.";
    else if (form.email.length > 100)
      e.email = "Email must be under 100 characters.";

    if (form.company && form.company.trim().length > 100)
      e.company = "Company name must be under 100 characters.";

    if (!form.message.trim() || form.message.trim().length < 5)
      e.message = "Message must be at least 5 characters.";
    else if (form.message.trim().length > 1000)
      e.message = `Message too long (${form.message.trim().length}/1000).`;

    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: null });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setStatus("loading");
    setErrors({});

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", phone: "", email: "", company: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error("ERROR:", err);
      setStatus("error");
    }
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#0D0F0E", color: "#F0EDE5", minHeight: "100vh" }}>

      <section style={heroBanner}>
        <p style={eyebrow}>Contact Us</p>
        <h1 style={heroHeading}>
          Let's <span style={{ color: "#3EAD72" }}>Work Together</span>
        </h1>
        <p style={heroSub}>
          Reach out for bulk orders, pricing inquiries, or any supply requirements. We typically respond within 24 hours.
        </p>
      </section>

      <section style={mainSection}>
        <div style={{ maxWidth: "560px", margin: "0 auto" }}>

          <div style={formCard}>
            <h3 style={formTitle}>Send a Message</h3>

            <form onSubmit={handleSubmit} style={formStyle}>
              <div style={fieldGroup}>
                <label style={labelStyle}>Your Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="e.g. Rahul Sharma"
                  value={form.name}
                  onChange={handleChange}
                  required
                  style={{ ...inputStyle, borderColor: errors.name ? "#f87171" : "rgba(184,134,11,0.3)" }}
                  onFocus={e => e.target.style.borderColor = errors.name ? "#f87171" : "#3EAD72"}
                  onBlur={e => e.target.style.borderColor = errors.name ? "#f87171" : "rgba(184,134,11,0.3)"}
                />
                {errors.name && <span style={errorField}>{errors.name}</span>}
              </div>

              <div style={fieldGroup}>
                <label style={labelStyle}>Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  placeholder="e.g. +91 98765 43210"
                  value={form.phone}
                  onChange={handleChange}
                  style={{ ...inputStyle, borderColor: errors.phone ? "#f87171" : "rgba(184,134,11,0.3)" }}
                  onFocus={e => e.target.style.borderColor = errors.phone ? "#f87171" : "#3EAD72"}
                  onBlur={e => e.target.style.borderColor = errors.phone ? "#f87171" : "rgba(184,134,11,0.3)"}
                />
                {errors.phone && <span style={errorField}>{errors.phone}</span>}
              </div>

              <div style={fieldGroup}>
                <label style={labelStyle}>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="e.g. rahul@company.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  style={{ ...inputStyle, borderColor: errors.email ? "#f87171" : "rgba(184,134,11,0.3)" }}
                  onFocus={e => e.target.style.borderColor = errors.email ? "#f87171" : "#3EAD72"}
                  onBlur={e => e.target.style.borderColor = errors.email ? "#f87171" : "rgba(184,134,11,0.3)"}
                />
                {errors.email && <span style={errorField}>{errors.email}</span>}
              </div>

              <div style={fieldGroup}>
                <label style={labelStyle}>Company Name</label>
                <input
                  type="text"
                  name="company"
                  placeholder="e.g. Tata Steel Ltd."
                  value={form.company}
                  onChange={handleChange}
                  style={{ ...inputStyle, borderColor: errors.company ? "#f87171" : "rgba(184,134,11,0.3)" }}
                  onFocus={e => e.target.style.borderColor = errors.company ? "#f87171" : "#3EAD72"}
                  onBlur={e => e.target.style.borderColor = errors.company ? "#f87171" : "rgba(184,134,11,0.3)"}
                />
                {errors.company && <span style={errorField}>{errors.company}</span>}
              </div>

              <div style={fieldGroup}>
                <label style={labelStyle}>Your Message *</label>
                <textarea
                  name="message"
                  placeholder="Describe your requirements, product needed, quantity, etc."
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  style={{ ...inputStyle, resize: "vertical", borderColor: errors.message ? "#f87171" : "rgba(184,134,11,0.3)" }}
                  onFocus={e => e.target.style.borderColor = errors.message ? "#f87171" : "#3EAD72"}
                  onBlur={e => e.target.style.borderColor = errors.message ? "#f87171" : "rgba(184,134,11,0.3)"}
                />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  {errors.message ? <span style={errorField}>{errors.message}</span> : <span />}
                  <span style={charCount}>{form.message.length}/1000</span>
                </div>
              </div>

              {status === "success" && (
                <div style={successMsg}>✔ Message sent successfully! We'll get back to you soon.</div>
              )}
              {status === "error" && (
                <div style={errorMsg}>✘ Something went wrong. Please try again or contact us directly.</div>
              )}

              <button
                type="submit"
                style={status === "loading" ? { ...submitBtn, opacity: 0.7 } : submitBtn}
                disabled={status === "loading"}
              >
                {status === "loading" ? "Sending..." : "Send Message →"}
              </button>
            </form>
          </div>

        </div>
      </section>

      <footer style={footerStyle}>
        <div>
          <p style={{ fontSize: "18px", color: "#B8860B", fontFamily: "Georgia, serif" }}>Ishanya Industries</p>
          <p style={{ fontSize: "13px", color: "#9A9688", marginTop: "4px" }}>Trusted Industrial Raw Materials Supplier — India</p>
        </div>
        <p style={{ fontSize: "13px", color: "#9A9688" }}>Bulk Orders | Fast Delivery | Pan-India Supply</p>
      </footer>

    </div>
  );
}


const heroBanner = {
  background: "linear-gradient(160deg, #0D0F0E 0%, #111510 60%, #0A0E0B 100%)",
  padding: "120px 48px 80px",
  textAlign: "center",
  borderBottom: "1px solid rgba(184,134,11,0.2)",
};

const eyebrow = {
  fontSize: "11px",
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: "#B8860B",
  marginBottom: "16px",
};

const heroHeading = {
  fontFamily: "Georgia, serif",
  fontSize: "clamp(32px, 4vw, 50px)",
  lineHeight: "1.15",
  marginBottom: "20px",
};

const heroSub = {
  fontSize: "15px",
  color: "#9A9688",
  maxWidth: "520px",
  margin: "0 auto",
  lineHeight: "1.7",
};

const mainSection = {
  maxWidth: "1060px",
  margin: "0 auto",
  padding: "80px 48px",
};

const grid = {
  display: "flex",
  gap: "48px",
  alignItems: "flex-start",
  flexWrap: "wrap",
};

const infoCol = {
  flex: "1 1 300px",
};

const sectionTag = {
  fontSize: "11px",
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: "#B8860B",
  marginBottom: "12px",
};

const infoHeading = {
  fontFamily: "Georgia, serif",
  fontSize: "clamp(22px, 2.5vw, 30px)",
  color: "#F0EDE5",
  marginBottom: "14px",
};

const infoBody = {
  fontSize: "14px",
  color: "#9A9688",
  lineHeight: "1.8",
  marginBottom: "32px",
};

const infoCards = {
  display: "flex",
  flexDirection: "column",
  gap: "16px",
  marginBottom: "32px",
};

const infoCard = {
  display: "flex",
  alignItems: "flex-start",
  gap: "16px",
  background: "#1A1E1B",
  border: "1px solid rgba(184,134,11,0.18)",
  borderRadius: "4px",
  padding: "16px 20px",
};

const infoIcon = {
  fontSize: "18px",
  marginTop: "2px",
  flexShrink: 0,
};

const infoLabel = {
  fontSize: "10px",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "#9A9688",
  margin: "0 0 4px",
};

const infoValue = {
  fontSize: "14px",
  color: "#F0EDE5",
  margin: 0,
  textDecoration: "none",
  lineHeight: "1.5",
};

const waBtn = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  background: "#25D366",
  color: "#0D0F0E",
  border: "none",
  padding: "12px 24px",
  fontSize: "13px",
  fontWeight: "500",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  borderRadius: "2px",
  cursor: "pointer",
};

const formCard = {
  flex: "1 1 360px",
  background: "#1A1E1B",
  border: "1px solid rgba(184,134,11,0.2)",
  borderRadius: "4px",
  padding: "48px 40px",
};

const formTitle = {
  fontFamily: "Georgia, serif",
  fontSize: "24px",
  color: "#F0EDE5",
  marginBottom: "32px",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "24px",
};

const fieldGroup = {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
};

const labelStyle = {
  fontSize: "12px",
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "#B8860B",
  fontWeight: "500",
};

const inputStyle = {
  padding: "14px 16px",
  background: "#0D0F0E",
  border: "1px solid rgba(184,134,11,0.3)",
  borderRadius: "2px",
  color: "#F0EDE5",
  fontSize: "15px",
  outline: "none",
  fontFamily: "'Segoe UI', sans-serif",
  transition: "border-color 0.2s",
};

const submitBtn = {
  padding: "16px",
  background: "#B8860B",
  color: "#0D0F0E",
  border: "none",
  borderRadius: "2px",
  fontSize: "14px",
  fontWeight: "600",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  cursor: "pointer",
  marginTop: "8px",
};

const successMsg = {
  background: "rgba(62,173,114,0.1)",
  border: "1px solid rgba(62,173,114,0.3)",
  color: "#3EAD72",
  padding: "12px 16px",
  borderRadius: "2px",
  fontSize: "13px",
};

const errorMsg = {
  background: "rgba(220,53,53,0.1)",
  border: "1px solid rgba(220,53,53,0.3)",
  color: "#f87171",
  padding: "12px 16px",
  borderRadius: "2px",
  fontSize: "13px",
};

const errorField = {
  fontSize: "12px",
  color: "#f87171",
  marginTop: "2px",
};



const charCount = {
  fontSize: "11px",
  color: "#9A9688",
  marginTop: "4px",
  textAlign: "right",
};

const footerStyle = {
  background: "#151916",
  borderTop: "1px solid rgba(184,134,11,0.2)",
  padding: "36px 48px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "16px",
};