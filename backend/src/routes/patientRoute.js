const express = require('express');

const patientRouter = express.Router();

// // all UnderDevelopment 
// // Generates the 6-digit PIN for provider linking
// patientRouter.post('/access-pin', generatePinController);

// // Revokes a doctor's or caregiver's access to the patient's data.
// patientRouter.delete('/providers/:id/unlink', unlinkProviderController);

// // Revokes a doctor's or caregiver's access to the patient's data.
// patientRouter.post('/vitals/manual', logManualVitalsController);

// // Ingests manual vital signs and triggers ML
// patientRouter.post('/vitals/sync', syncHealthConnectController);

// // Receives automated OAuth device push and triggers ML
// patientRouter.get('/vitals/history', getVitalsHistoryController);

// // Fetches historical timeline for charts
// patientRouter.get('/medications', getMedicationsController);

// // Fetches daily prescriptions and stock count
// patientRouter.patch('/medications/:id/take', logMedicationIntakeController);

// // Tracks adherence and decrements inventory
// patientRouter.get('/appointments', getAppointmentsController);

// // Fetches past and upcoming visits
// patientRouter.post('/appointments/request', requestAppointmentController);

// // Submits a new slot request to a linked doctor
// patientRouter.post('/ehr/upload', uploadPatientEhrController);

module.exports = patientRouter;