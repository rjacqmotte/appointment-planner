import React from "react";
import { ContactPicker } from "../contactPicker/ContactPicker";

const getTodayString = () => {
  const [month, day, year] = new Date()
    .toLocaleDateString("en-US")
    .split("/");
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
};

// Render a web form to collect the necessary appointment information
export const AppointmentForm = ({
  contacts,
  title,
  setTitle,
  contact,
  setContact,
  date,
  setDate,
  time,
  setTime,
  handleSubmit
}) => {

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="title">Name</label>
      <input 
        name='title' 
        type='text'
        id='title'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="appointment"
      />
      <label htmlFor="date">Date</label>
      <input 
        name='date' 
        type='date'
        id='date'
        min={getTodayString()}
        value={date}
        onChange={(e) => setDate(e.target.value)}
        placeholder="12/21/26"
      />
      <label htmlFor="time">Time</label>
      <input 
        name='time' 
        type='time'
        id='time'
        value={time}
        onChange={(e) => setTime(e.target.value)}
        placeholder="8:00"
      />
      <ContactPicker 
        contacts={contacts}
        value={contact}
        name='contacts'
        onChange={(e) => setContact(e.target.value)}
      />
      <br />
      <button type='submit'>Submit</button>
    </form>
  );
};
