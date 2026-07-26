const express = require('express');

const doctorRouter = express.Router();

// // all UnderDevelopment
// // Executes the 6-digit PIN handshake
// doctorRouter.post('/link-patient', linkPatientController);

// // Returns linked patients sorted descending by AI risk score
// doctorRouter.get('/dashboard', getTriageQueueController);

// // Returns EHR PDFs, exercise trends, and AI SHAP breakdown
// doctorRouter.get('/patients/:id/deep-dive', getPatientDeepDiveController);

// // Allows doctor to upload clinical PDF lab reports for a patient
// doctorRouter.post('/patients/:id/ehr/upload', uploadClinicalEhrController);

// // Adds a new medication to a patient's profile
// doctorRouter.post('/patients/:id/prescribe', createPrescriptionController);

// // Modifies or discontinues an existing drug
// doctorRouter.patch('/patients/:id/prescribe/:medId', updatePrescriptionController);

// // Fetches all incoming requests from linked patients
// doctorRouter.get('/appointments', getPendingAppointmentsController);

// // Accepts, declines, or reschedules visits
// doctorRouter.patch('//appointments/:id/status', updateAppointmentStatusController);

module.exports = doctorRouter;