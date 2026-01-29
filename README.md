# 🏥 MedicChat - Medical Communication Platform

A WhatsApp-like application built exclusively for medical professionals and patients to communicate securely.

---

## 📋 Frontend Structure

### **Pages Created:**

#### 1. **index.html** - LOGIN PAGE
- **Purpose**: User login entry point
- **Features**:
  - Email and password login
  - Show/hide password toggle
  - Remember me option
  - Forgot password link
  - Social login (Google, Facebook)
  - Register link to registration page
- **Connects To**: 
  - `register.html` (registration page)
  - Backend: `/api/login/` endpoint
  - OAuth: Google & Facebook
- **User Journey**: This is the FIRST page users see

---

#### 2. **register.html** - REGISTRATION PAGE
- **Purpose**: Create new user account
- **Features**:
  - 3-step registration process (Progress bar)
  - Step 1: Basic Information (Name, Email, Profession, License)
  - Step 2: Contact & Location (Country with all countries alphabetically, Phone, State, City)
  - Step 3: Security (Password, Confirm Password, Terms, 2FA)
  - **IMPORTANT**: Shows ALL countries in the world with country codes (+1, +44, etc.)
  - Real-time password strength indicator
  - Country code auto-updates when country selected
- **Connects To**:
  - Backend: `/api/register/` endpoint
  - Validates unique email and phone number
  - Location database for state/city filtering
- **User Journey**: New users register here before logging in

---

#### 3. **chat.html** - CHATROOM PAGE
- **Purpose**: Main messaging interface between doctors and patients
- **Features**:
  - Conversation list sidebar (shows all active chats)
  - Message display area (FIXED HEIGHT to prevent screen enlargement)
  - Send, edit, delete messages
  - **Delete Options**: "Delete for Everyone" or "Delete for Me"
  - Voice call button (📞)
  - Video call button (📹)
  - View user profile button
  - Attach files
  - Emoji picker
  - Message search/filter
  - Voice call modal with call controls (Mute, Speaker)
  - Video call modal with two video streams
  - Invite users modal
- **IMPORTANT**: Input field has MAX-HEIGHT to prevent screen enlargement when typing
- **Connects To**:
  - Backend: `/api/messages/send/`, `/api/messages/edit/`, `/api/messages/delete/`
  - WebRTC: Audio/Video calling library
  - File upload: `/api/messages/upload-file/`
  - `profile.html` (view doctor info)
  - `directory.html` (find new doctors)
  - `health.html` (health tracking)
- **User Journey**: Main page after login - users spend most time here

---

#### 4. **health.html** - HEALTH TRACKING PAGE
- **Purpose**: Track personal health separately from messaging
- **Features**:
  - **6 Main Tabs**:
    1. **Overview**: Health score, recent vitals, upcoming appointments, recent activity
    2. **Vitals**: Blood pressure, heart rate, temperature, oxygen, weight, glucose
       - Shows graphs for each vital sign
       - Detailed log table with historical data
    3. **Medications**: Active medications, medication history, dosage reminders
    4. **Appointments**: Upcoming appointments with video call integration, past appointments
    5. **Medical History**: Allergies, chronic conditions, past surgeries, family history
    6. **Reports**: Lab results, imaging, prescriptions, medical certificates
  - Modal for logging vitals
  - Modal for adding medications
  - Modal for scheduling appointments
  - All sections fully editable
- **Connects To**:
  - Backend: `/api/health/vitals/`, `/api/health/medications/`, `/api/appointments/schedule/`
  - Chart library: For vital sign graphs
  - Video call system: For appointment video links
  - `chat.html` (back to messages)
- **User Journey**: Separate from chat - users switch here to manage health data

---

#### 5. **profile.html** - USER PROFILE PAGE
- **Purpose**: View doctor/professional profiles and report users
- **Features**:
  - Doctor profile display (Avatar, name, profession, location, rating)
  - **4 Information Tabs**:
    1. **About**: Bio, education, credentials, languages, insurance
    2. **Specializations**: Medical specialties and services offered
    3. **Availability**: Weekly schedule with bookable time slots
    4. **Reviews**: Patient reviews and ratings
  - Message button (start chat)
  - Voice call button
  - Video call button
  - **REPORT USER BUTTON** (Safety feature)
    - Report reasons: Harassment, Inappropriate behavior, Spam, Fake profile, Professional misconduct, Abuse
    - Can attach evidence (screenshots)
    - Option to report anonymously
    - Connects to admin review system
  - Add to contacts option
  - Book appointment modal with reason
- **Connects To**:
  - Backend: `/api/users/profile/`, `/api/reports/submit/`
  - `chat.html` (send message)
  - WebRTC: Voice/video calling
  - Appointment system
- **User Journey**: Accessed from chat, directory, or search results

---

#### 6. **directory.html** - DOCTORS DIRECTORY PAGE
- **Purpose**: Find and filter medical professionals
- **Features**:
  - **Comprehensive Search & Filters**:
    - Search bar (name/specialization)
    - Country filter (Shows only doctors actively using platform)
    - State/Province filter (Filter by location within country)
    - City filter (Find doctors in your specific city)
    - Specialization filter (Doctor type)
    - Minimum rating filter
    - Availability filter (Available now, Telemedicine, In-person)
  - **Doctor Cards Display**:
    - Avatar, name, profession
    - Location (City, State, Country)
    - Specializations
    - Experience years
    - Rating and reviews
    - Consultation fee
    - **Status badges**: Online/Offline, Verified
    - **Available services**: Icons for video, voice, in-person, prescriptions
    - Message button
    - View profile button
  - Pagination (multiple pages)
  - No results message
  - Clear filters button
  - **IMPORTANT**: Only shows doctors/professionals who are ACTIVELY using the platform
- **Connects To**:
  - Backend: `/api/users/directory/`, `/api/users/filter/`
  - `profile.html` (view full profile)
  - `chat.html` (start chat)
- **User Journey**: Users access from "New Chat" button to find doctors

---

### **CSS File - styles.css**
- **Complete Styling** for all pages
- **Fully Responsive**:
  - Desktop (1200px+)
  - Tablet (768px - 1199px)
  - Mobile (480px - 767px)
  - Small Mobile (<480px)
- **IMPORTANT FEATURES**:
  - Fixed textarea height to prevent screen enlargement
  - Fixed chat input area at bottom
  - Fixed messages container with scroll
  - Input fields sized properly for mobile (16px font to prevent auto-zoom)
  - Flexible grid layouts
  - Touch-friendly buttons
- **Design System**:
  - Medical blue color theme (#0066cc)
  - Consistent spacing
  - Smooth transitions
  - Shadow effects
  - Status indicators (online/offline)

---

### **JavaScript Files**

#### **script.js** - Main JavaScript
Contains all functionality for:
- **Login**: Form validation, password toggle, social login
- **Registration**: Multi-step form, validation, country selection, password strength
- **Chat**: Send/edit/delete messages, voice/video calls, file upload, emoji picker
- **Health Tracking**: Tab switching, add vitals, medications, appointments
- **Profile**: Tab switching, reporting system, appointment booking
- **Directory**: Doctor filtering, search, pagination
- **Modals**: Open/close popups for all operations
- **Utilities**: Time/date formatting, validation

#### **countries.js** - Countries Database
- **195+ Countries** listed alphabetically
- Each country includes:
  - Country name
  - Country code (2-letter: "US", "IN", "GB")
  - Phone code ("+1", "+91", "+44")
- **Example Format**:
  ```javascript
  { name: "United States", code: "US", phone: "+1" }
  { name: "India", code: "IN", phone: "+91" }
  { name: "United Kingdom", code: "GB", phone: "+44" }
  ```
- Function to populate dropdown
- Function to update phone code display

---

## 🔌 Connection Points to Backend

Here's where each page connects to the Python Django backend:

### **Authentication**
- **Login**: `POST /api/login/`
  - Send: email, password
  - Receive: authentication token, user info
  
- **Register**: `POST /api/register/`
  - Send: Full user data (name, email, phone, location, profession, password)
  - Validate: Unique email, unique phone number

### **Messages**
- **Send Message**: `POST /api/messages/send/`
  - Send: message text, recipient_id, timestamp
  - Store in database
  
- **Edit Message**: `PUT /api/messages/:id/edit/`
  - Send: new message text
  
- **Delete (Everyone)**: `DELETE /api/messages/:id/delete-everyone/`
  - Remove completely from all users
  
- **Delete (Me)**: `DELETE /api/messages/:id/delete-me/`
  - Hide only for current user
  
- **Upload File**: `POST /api/messages/upload-file/`
  - Send: file data

### **Communications**
- **Voice Call**: WebRTC with signaling server at `/api/calls/voice/`
- **Video Call**: WebRTC with signaling server at `/api/calls/video/`
- **Screen Share**: WebRTC extension

### **Health Tracking**
- **Add Vital**: `POST /api/health/vitals/add/`
- **Get Vitals**: `GET /api/health/vitals/`
- **Add Medication**: `POST /api/health/medications/add/`
- **Schedule Appointment**: `POST /api/appointments/schedule/`
- **Get Appointments**: `GET /api/appointments/`

### **Users & Directory**
- **Get User Profile**: `GET /api/users/:id/profile/`
- **Get Directory**: `GET /api/users/directory/`
- **Filter Users**: `POST /api/users/filter/`
  - Filters: country, state, city, specialization, rating, availability
  - Returns: Only users with active sessions

### **Safety & Reporting**
- **Report User**: `POST /api/reports/submit/`
  - Send: reported_user_id, reason, description, evidence
  - Route to admin review queue
  
- **Block User**: `POST /api/users/block/`
- **Mute Notifications**: `POST /api/notifications/mute/`

### **Data Storage**
- **Users Table**: email, phone (unique), country, state, city, profession, license, password
- **Messages Table**: sender_id, receiver_id, content, timestamp, edited_at, deleted_for
- **Health Data**: vitals, medications, appointments, medical_history
- **Reports**: reporter_id, reported_user_id, reason, status (pending/reviewed/dismissed)

---

## 🎨 Design Features

### **Responsive Design** (Mobile-First)
1. ✅ **Mobile**: All buttons large enough to tap
2. ✅ **Tablets**: Two-column layouts where appropriate
3. ✅ **Desktop**: Full three-column layout possible
4. ✅ **Landscape Mode**: Text input doesn't enlarge screen

### **User Experience**
1. **Clear Navigation**: Users always know where they are
2. **Confirmation Dialogs**: Delete actions ask for confirmation
3. **Loading States**: Buttons show loading during requests
4. **Error Messages**: Red text shows validation errors
5. **Success Feedback**: Alerts confirm completed actions

### **Accessibility**
1. Label associations with form fields
2. Color contrast meets WCAG standards
3. Touch targets at least 44x44 pixels
4. Keyboard navigation supported

---

## 🚀 How to Use (For Users)

### **Registration Flow**:
1. Click "Register here" on login page
2. **Step 1**: Fill Name, Email, Profession, License
3. **Step 2**: Select Country from alphabetical list (see phone code), Phone, State, City
4. **Step 3**: Create password, confirm, agree to terms
5. Click "Register Account"
6. Redirects to login page

### **Login Flow**:
1. Enter email and password
2. Optional: Check "Remember me"
3. Click "Login" or use social login
4. Taken to chat page

### **Finding Doctors**:
1. Click "New Chat" button in messages
2. Directed to directory page
3. Use filters (Country → State → City) to find nearby doctors
4. Sort by rating or specialization
5. Click "View Profile" to see full details
6. Click "Message" to start chat

### **Health Tracking**:
1. Click "Health Tracker" (available from chat or navigation)
2. View health overview
3. Add vitals, medications, appointments in respective tabs
4. Schedule appointments with doctors
5. Download medical reports

### **Reporting**:
1. While viewing doctor's profile, click "Report User"
2. Select reason for report
3. Describe the issue
4. Optionally attach evidence
5. Submit anonymously or with contact info
6. Admin reviews within 24 hours

---

## 📱 Responsive Breakpoints

```css
Desktop:    1200px+
Tablet:     768px - 1199px
Mobile:     480px - 767px
Small:      <480px
```

---

## 🔐 Security Features

1. ✅ Password strength indicator
2. ✅ Two-Factor Authentication option
3. ✅ User reporting system for safety
4. ✅ Block/mute features
5. ✅ Secure message encryption (to be implemented in backend)
6. ✅ Anonymous reporting option
7. ✅ Admin moderation queue

---

## 🎯 File Organization

```
frontend/
├── index.html          (Login page)
├── register.html       (Registration - 3 steps)
├── chat.html          (Main messaging interface)
├── health.html        (Health tracking with 6 tabs)
├── profile.html       (User profiles + reporting)
├── directory.html     (Find doctors with filters)
├── styles.css         (All responsive styling)
├── script.js          (All JavaScript functionality)
├── countries.js       (195+ countries with phone codes)
└── README.md          (This file)
```

---

## 🔄 Complete User Journey

```
1. User visits index.html (Login Page)
   ↓
2. Clicks "Register here" → register.html
   - Fills 3-step form
   - Selects country from alphabetical list
   - Creates account
   ↓
3. Returns to index.html (Login Page)
   - Enters credentials
   - Clicks Login
   ↓
4. Taken to chat.html (Main Chat Page)
   - Can send/edit/delete messages
   - Can make voice/video calls
   - Can click on doctor to view profile.html
   ↓
5. From chat, can access:
   - directory.html (Find new doctors) via "New Chat" button
   - health.html (Track health) via menu
   - profile.html (View doctor info) via header button
   ↓
6. Can report users from profile.html
   - Report reasons with evidence
   - Anonymous or with contact
```

---

## 💡 Key Features Summary

- ✅ **WhatsApp-like messaging** - Send, edit, delete messages
- ✅ **Location-based filtering** - Find doctors by Country → State → City
- ✅ **Voice & Video calls** - Real-time communication
- ✅ **Health tracking** - Separate from messaging, all health data in one place
- ✅ **User safety** - Report system, block, mute features
- ✅ **Fully responsive** - Works on all devices
- ✅ **All countries** - 195+ countries with phone codes
- ✅ **No screen enlargement** - Input fields properly sized
- ✅ **Professional profiles** - View doctor credentials, reviews, availability
- ✅ **Appointment booking** - Schedule visits directly from app
- ✅ **Medical documents** - Store lab results, prescriptions, certificates

---

## 🔧 Backend Setup (Django) - To Be Implemented

```
backend/
├── medic_consult/
├── api/
│   ├── models.py        (User, Message, Health, Appointment models)
│   ├── views.py         (API endpoints)
│   ├── urls.py          (Route definitions)
│   └── serializers.py   (Data serialization)
├── manage.py
└── requirements.txt
```

---

## 📝 Notes

- All HTML comments explain the connection points to backend
- Comments written in simple language ("like you would to a one year old")
- CSS uses mobile-first responsive design
- JavaScript is modular and well-commented
- Ready for backend integration
- No sensitive data hardcoded

---

**Version**: 1.0  
**Created**: January 2026  
**Status**: Frontend Complete - Awaiting Backend Integration
 n]
 