import { React } from "react";

// Creates a dropdown list based on existing contacts
export const ContactPicker = ({ contacts, onChange, value, name }) => {
  
  return (

    <>
      <select onChange={onChange} value={value} name={name}>
        {/* Default option if nothing is selected. */}
        <option value=''>No Contact Selected</option>
        {/* Lists all parameters of appointment.description */}
        {contacts.map((contact, index) => (
          <option key={index} value={contact.name}>{contact.name}</option>
        ))
        }
      </ select>
    </>
  );
};
