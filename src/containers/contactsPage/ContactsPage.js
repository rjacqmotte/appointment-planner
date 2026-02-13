import React, { useState, useEffect } from "react";
import { ContactForm } from "../../components/contactForm/ContactForm";
import { TileList } from "../../components/tileList/TileList";

// Page layout for contacts and local logic
export const ContactsPage = ({ contacts, newContact }) => {
  // local states
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [duplicate, setDuplicate] = useState(false);

  useEffect(() => {
    // Check if the name already exists
    const checkDuplicate = contacts.map((contact) => contact.name.toUpperCase() === name.toUpperCase());
    const isDuplicate = checkDuplicate.includes(true);
    setDuplicate(isDuplicate);
  }, [name, contacts]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!duplicate) {
      // Create new contact
      newContact(name, phone, email);
      // Clear the form
      setName("");
      setPhone("");
      setEmail("");
    }
    else {
      console.error("Contact already exists");
      alert("this contact name already exists, choose another name please.");
    }
  };

  return (
    <div>
      <section>
        <h2>Add Contact</h2>
        <ContactForm
          name={name}
          phone={phone}
          email={email}
          setName={setName}
          setPhone={setPhone}
          setEmail={setEmail}
          handleSubmit={handleSubmit}
        />
      </section>
      <hr />
      <section>
        <h2>Contacts</h2>
        <TileList arrayToDisplay={contacts} />
      </section>
    </div>
  );
};
