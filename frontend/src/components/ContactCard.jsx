import React from 'react';

function ContactCard({ contact }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '8px' }}>
      <h3>{contact.name}</h3>
      <p>{contact.email}</p>
      <p>{contact.phone}</p>
      <p>{contact.company}</p>
    </div>
  );
}

export default ContactCard;
