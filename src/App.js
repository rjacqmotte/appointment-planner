import React, { useState } from "react";
import {
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  Navigate,
} from "react-router-dom";
import Root, { ROUTES } from "./components/root/Root";
import { AppointmentsPage } from "./containers/appointmentsPage/AppointmentsPage";
import { ContactsPage } from "./containers/contactsPage/ContactsPage";
import { mockContacts, mockAppointments } from "./mockData";



// Main component. Handles React Router and main states
function App() {

  // State variables: arrays of contacts and appointments
  const [contacts, setContacts] = useState(mockContacts);
  
  function newContact(name, phone, email) {
    setContacts((prev) => [
      ...prev,
      { name: name, description: { phone: phone, email: email } },
    ]);
  }
  

  const [appointments, setAppointments] = useState(mockAppointments);

  const newAppointment = (name, contact, date, time) => {
    setAppointments((prev) => [
      ...prev,
      { name: name, description: { contact: contact, date: date, time: time } },
    ]);
  };

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Root />}>
        <Route index element={<Navigate to={ROUTES.CONTACTS} replace />} />
        <Route
          path={ROUTES.CONTACTS}
          element={
          <ContactsPage
            contacts={contacts}
            newContact={newContact} 
          />}
        />
        <Route
          path={ROUTES.APPOINTMENTS}
          element={
            <AppointmentsPage
              appointments={appointments}
              newAppointment={newAppointment}
              contacts={contacts}
            />
          }
        />
      </Route>,
    ),
  );

  return <RouterProvider router={router} />;
}

export default App;
