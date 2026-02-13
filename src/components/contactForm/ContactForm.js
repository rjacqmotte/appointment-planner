import React from "react";

// Collects data to create a new contact
export const ContactForm = ({
  name,
  setName,
  phone,
  setPhone,
  email,
  setEmail,
  handleSubmit
}) => {
  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input 
        name='name' 
        type='text'
        id='name'
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Jerome Durant"
      />
      <label htmlFor="phone">Phone</label>
      <input 
        name='phone' 
        type='tel'
        pattern='[0-9]{10,13}'
        title='10 to 13 digits'
        id='phone'
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="0032452785662"
      />
      <label htmlFor="email">Email</label>
      <input 
        name='email' 
        type='email'
        id='email'
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="j.durant@email.com"
      />
      <button type='submit'>Submit</button>
    </form>
  );
};

