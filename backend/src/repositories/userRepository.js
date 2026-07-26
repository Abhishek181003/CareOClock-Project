const User = require('../schema/userSchema');

/**
 * To create a new user
 * @param {Object} userData - The user payload from the service layer.
 * @returns {Promise<Object>}
 */

async function createUser(userDetails){
    const user = await User.create(userDetails);
    return user;
}

/** 
 * To get user by id
 * @param {String}
 * @returns {Promise<Object>}
 */
async function findUserById(id){
    const user = await User.findById(id);
    return user;
}
/** 
 * To get user by email
 * @param {String}
 * @returns {Promise<Object>}
 */
async function findUserByEmail(email , isPass){
    if(isPass.includePassword===true){
        return await User.findOne({email}).select("+password");
    }
    const user = await User.findOne({email});
    return user;
}

/** 
 * To update user by id
 * @param {ObjectId} id
 * @param {Object} updateData
 * @returns {Promise<Object>}
 */
async function updateUserById(id , updateData){
    const user = await User.findByIdAndUpdate(id , updateData , {new : true , runValidators:true});
    return user;
}

/** 
 * To update user by email
 * @param {String} email
 * @param {Object} updateData
 * @returns {Promise<Object>}
 */
async function updateUserByEmail(email, updateData) {
    const user = await User.findOneAndUpdate({email : email}, updateData, { new: true, runValidators: true });
    return user;
}

/** 
 * To get the all the linked patient
 * @param {ObjectId} id
 * @returns {Promise<Array>}
 */
async function getLinkedPatients(id) {
    const patientList = await User.findById(id).populate(
        {
            path: "assignedPatients", // The path property specifies the exact field name inside your current schema that contains the reference to be populated.
            select: "name email dateOfBirth gender phone profilePicture bloodGroup"   
        }
    )
    return patientList;
}

/**
 * Executes the bidirectional database update for account linking.
 * Note: Validation of PIN and expiration happens in the Service layer.
 * @param {String} patientId 
 * @param {String} providerId 
 * @param {String} providerRole - 'Doctor' or 'Caregiver'
 */
async function establishPatientProviderLink(patientId , providerId , providerRole){
    const providerUpdateField = providerRole === "Doctor" ? "assignedDoctors" : "assignedCaregivers";

    // 1. Update Patient: Add provider and nullify the PIN
    const patient = await User.findByIdAndUpdate(
        patientId,
        {   
            // $addToSet adds the value to the array only if it doesn't already exist.
            // Prevents duplicate doctor/caregiver IDs.
            // $push -> Always add to an array (duplicates allowed).
            $addToSet: {
                // [] is computed property syntax.
                // It uses the value of providerUpdateField ("assignedDoctors" or
                // "assignedCaregivers") as the field name.
                [providerUpdateField]: providerId 
            },
            // $set updates the specified fields without affecting other fields.
            $set: {
                accessPin: null,
                accessPinExpiresAt: null
            }
        },
        { new: true }
    );

    // 2. Update Provider: Add patient to their list
    const provider = await User.findByIdAndUpdate(
        providerId,
        {
            $addToSet: {
                assignedPatients: patientId
            }
        },
        { new: true }
    );

    return { patient, provider };
}

module.exports = {
    createUser,
    findUserById,
    findUserByEmail,
    updateUserById,
    updateUserByEmail,
    getLinkedPatients,
    establishPatientProviderLink
}