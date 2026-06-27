import React from 'react';
import ContactCard from './ContactCard';

function ContactList({ contacts }) {
  return (
    <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
      {contacts.map((contact) => (
        <ContactCard key={contact.id || contact.email} contact={contact} />
      ))}
    </div>
  );
}

export default ContactList;
