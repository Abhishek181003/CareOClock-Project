const mongoose = require('mongoose');
const validator = require('validator'); // Industry standard validation library

const userSchema = new mongoose.Schema({
    // --- Profile Details ---
    name: {
        type: String,
        required: [true, 'Please provide a full name'],
        trim: true,
        maxLength: [100, 'Name cannot exceed 100 characters']
    },
    email: {
        type: String,
        required: [true, 'Please provide an email'],
        unique: true,
        lowercase: true,
        trim: true,
        validate: [validator.isEmail, 'Please provide a valid email address'],
        index: true,
    },
    dateOfBirth: {
        type: Date,
        required: [true, 'Please provide date of birth']
    },
    gender: {
        type: String,
        enum: ['Male', 'Female', 'Other'],
        required: [true, 'Biological gender is required for ML risk evaluation']
    },
    phone: {
        type: String,
        required: [true, 'Please provide a phone number'],
        trim: true,
        validate: [validator.isMobilePhone, 'Please provide a valid phone number']
    },
    profilePicture: {
        type: String,
        default: '/avatars/default.jpg'
    },

    // --- Clinical Baseline ---
    height: {
        type: Number, // Stored in centimeters (cm)
        required: [
            function () { return this.role === 'Patient'; },
            'Height is required for Patients to calculate BMI for the AI model'
        ],
        min: [50, 'Invalid height'],
        max: [300, 'Invalid height']
    },
    bloodGroup: {
        type: String,
        enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
        default: null
    },

    // --- Authentication & Security ---
    password: {
        type: String,
        required: [true, 'Please provide a password'],
        minLength: [8, 'Password must be at least 8 characters'],
        select: false // Excluded from query results by default
    },
    
    isActive: {
        type: Boolean,
        default: true,
        select: false
    },

    // --- Role-Based Access Control (RBAC) ---
    role: {
        type: String,
        enum: ['Patient', 'Doctor', 'Caregiver'],
        required: [true, 'Please specify a user role'],
        index: true // Indexing for fast role-based filtering
    },

    // --- Patient-Provider Account Linking (Specs Requirement) ---
    accessPin: {
        type: String,
        select: false, // Hidden for security
        default: null
    },
    accessPinExpiresAt: {
        type: Date,
        default: null
    },

    // Role Relationships (References to other Users)
    assignedCaregivers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    assignedDoctors: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    assignedPatients: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],

    /// --- OAuth Integration (Google Fit REST API) ---
    googleFit: {
        isConnected: { type: Boolean, default: false },
        accessToken: { type: String, select: false },
        refreshToken: { type: String, select: false },
        tokenExpiry: { type: Date, select: false }
    },
    
   

    // --- Compliance & Consent ---
    termsAcceptedAt: {
        type: Date,
        required: [true, 'User must accept terms and conditions']
    },
    privacyPolicyAcceptedAt: {
        type: Date,
        required: [true, 'User must accept privacy policy']
    },

    // --- Emergency Contact ---
    emergencyContact: {
        name: { type: String, trim: true },
        relation: { type: String, trim: true },
        phone: {
            type: String,
            validate: [validator.isMobilePhone, 'Invalid emergency contact number']
        }
    },
    

}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// --- Virtual Field: Calculate Age Dynamically ---
userSchema.virtual('age').get(function () {
    if (!this.dateOfBirth) return null;
    const today = new Date();
    const birthDate = new Date(this.dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
});

userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();

    this.password = await bcrypt.hash(this.password, 12);

    next();
});


// --- Compound Indexes for Query Optimization ---
userSchema.index({ email: 1 });
userSchema.index({ role: 1 });
userSchema.index({ accessPin: 1 }, { sparse: true });

const User = mongoose.models.User || mongoose.model("User", userSchema);

module.exports = User;