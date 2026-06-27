import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import ContactForm from '../components/ContactForm';
import ContactList from '../components/ContactList';
import Footer from '../components/Footer';
import { getContacts, createContact } from '../services/api';

function Home() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const loadContacts = async () => {
    try {
      setLoading(true);
      const response = await getContacts();
      setContacts(response.data);
    } catch (error) {
      setMessage('Unable to load contacts.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const handleAddContact = async (contactData) => {
    try {
      const response = await createContact(contactData);
      setContacts((prev) => [response.data, ...prev]);
      setMessage('Contact added successfully.');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to add contact.');
    }
  };

  return (
    <div>
      <Navbar />
      <main className="page">
        <section className="hero">
          <div>
            <h1>Manage your contacts</h1>
            <p>Add and view your customer details from one place.</p>
          </div>
          <ContactForm onSubmit={handleAddContact} />
        </section>

        {message && <p className="message">{message}</p>}

        {loading ? <p>Loading contacts...</p> : <ContactList contacts={contacts} />}
      </main>
      <Footer />
    </div>
  );
}

export default Home;
