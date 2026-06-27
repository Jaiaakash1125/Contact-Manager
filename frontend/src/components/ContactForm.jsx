import React, { useState } from 'react';

function ContactForm({ onSubmit }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ name: '', email: '', phone: '', company: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <input name="name" value={form.name} placeholder="Name" onChange={handleChange} required />
      <input name="email" value={form.email} type="email" placeholder="Email" onChange={handleChange} required />
      <input name="phone" value={form.phone} placeholder="Phone" onChange={handleChange} required />
      <input name="company" value={form.company} placeholder="Company" onChange={handleChange} />
      <button type="submit">Add Contact</button>
    </form>
  );
}

export default ContactForm;
