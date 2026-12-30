import React, { useEffect, Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import WelcomeScreen from './pages/LoggingIn/WelcomeScreen';

const Home = lazy(() => import('./pages/Home'));

const Login = lazy(() => import('./pages/LoggingIn/Login'));
const SignUp = lazy(() => import('./pages/LoggingIn/SignUp'));
const ForgetPass = lazy(() => import('./pages/LoggingIn/ForgetPass'));
const Registration = lazy(() => import('./pages/LoggingIn/Registration'));
const Confirmation = lazy(() => import('./pages/LoggingIn/Confirmation'));
const Confirmed = lazy(() => import('./pages/LoggingIn/Confirmed'));
const CreateHealthID = lazy(() => import('./pages/QuizHero/CreateHealthID'));
const PersonalInfo = lazy(() => import('./pages/QuizHero/PersonalInfo'));
const PhysicalStats = lazy(() => import('./pages/QuizHero/PhysicalStats'));
const MedicalHistory = lazy(() => import('./pages/QuizHero/MedicalHistory'));
const Lifestyle = lazy(() => import('./pages/QuizHero/Lifestyle'));
const GeneticInfo = lazy(() => import('./pages/QuizHero/GeneticInfo'));
const EmergencyContact = lazy(() => import('./pages/QuizHero/EmergencyContacts'));
const AllSet = lazy(() => import('./pages/QuizHero/AllSet'));

// Quick Actions & Core Features
const QuickActions = lazy(() => import('./pages/QuickActions/QuickActions'));
const HealthID = lazy(() => import('./pages/QuickActions/HealthID'));
const Medicine = lazy(() => import('./pages/QuickActions/Medicine'));
const HealthAI = lazy(() => import('./pages/QuickActions/HealthAI'));
const WellnessPage = lazy(() => import('./pages/QuickActions/WellnessPage'));
const FamilyHub = lazy(() => import('./pages/QuickActions/FamilyHub'));
const AddFamily = lazy(() => import('./pages/QuickActions/AddFamily'));
const Emergency = lazy(() => import('./pages/QuickActions/Emergency'));
const Doctors = lazy(() => import('./pages/QuickActions/Doctors'));
const MyDoctors = lazy(() => import('./pages/QuickActions/MyDoctors'));
const Reports = lazy(() => import('./pages/QuickActions/Reports'));
const Appointments = lazy(() => import('./pages/QuickActions/Appointments'));
const Devices = lazy(() => import('./pages/QuickActions/Devices'));
const DeviceDashboard = lazy(() => import('./pages/QuickActions/DeviceDashboard'));
const SuccessfullyPaired = lazy(() => import('./pages/QuickActions/SuccessfullyPaired'));
const SyncingDevices = lazy(() => import('./pages/QuickActions/SyncingDevices'));
const Settings = lazy(() => import('./pages/QuickActions/Settings'));
const Security = lazy(() => import('./pages/QuickActions/Security'));
const Privacy = lazy(() => import('./pages/QuickActions/Privacy'));
const Notifications = lazy(() => import('./pages/QuickActions/Notifications'));
const Accessibility = lazy(() => import('./pages/QuickActions/Accessibility'));
const Preferences = lazy(() => import('./pages/QuickActions/Preferences'));
const Records = lazy(() => import('./pages/QuickActions/Records'));
const PersonalDetails = lazy(() => import('./pages/QuickActions/PersonalDetails'));

// NEW Settings Pages
const Profile = lazy(() => import('./pages/Settings/Profile'));
const SecurityDetails = lazy(() => import('./pages/Settings/SecurityDetails'));
const AccessibilitySettings = lazy(() => import('./pages/Settings/AccessibilitySettings'));
const HealthPreferences = lazy(() => import('./pages/Settings/HealthPreferences'));
const MedicalRecords = lazy(() => import('./pages/Settings/MedicalRecords'));
const AppointmentSettings = lazy(() => import('./pages/Settings/AppointmentSettings'));
const ConnectedDevices = lazy(() => import('./pages/Settings/ConnectedDevices'));
const NotificationSettings = lazy(() => import('./pages/Settings/NotificationSettings'));
const PrivacySettings = lazy(() => import('./pages/Settings/PrivacySettings'));
const EditProfile = lazy(() => import('./pages/Settings/EditProfile'));

// Help Center Hub & Guides
const HelpCenter = lazy(() => import('./pages/HelpCenter/HelpCenter'));
const CompleteProfile = lazy(() => import('./pages/HelpCenter/CompleteProfile'));
const HealthBasics = lazy(() => import('./pages/HelpCenter/HealthBasics'));
const BloodTypeDNA = lazy(() => import('./pages/HelpCenter/BloodTypeDNA'));
const AllergiesConditions = lazy(() => import('./pages/HelpCenter/AllergiesConditions'));
const CompleteReview = lazy(() => import('./pages/HelpCenter/CompleteReview'));
const ErrorPage = lazy(() => import('./pages/ErrorPage'));

// Medicine Tracker Module
const BasicInformation = lazy(() => import('./pages/MedicineTracker/BasicInformation'));
const DosageSchedule = lazy(() => import('./pages/MedicineTracker/DosageSchedule'));
const Reminders = lazy(() => import('./pages/MedicineTracker/Reminders'));
const AdditionalDetails = lazy(() => import('./pages/MedicineTracker/AdditionalDetails'));
const WaterIntake = lazy(() => import('./pages/WellnessLifestyle/WaterIntake'));
const SleepTracker = lazy(() => import('./pages/WellnessLifestyle/SleepTracker'));
const Nutrition = lazy(() => import('./pages/WellnessLifestyle/Nutrition'));
const Steps = lazy(() => import('./pages/WellnessLifestyle/Steps'));
const DrProfile = lazy(() => import('./pages/Doctors/DrProfile'));
const ChatDr = lazy(() => import('./pages/Doctors/ChatDr'));
const SelectDate = lazy(() => import('./pages/Doctors/SelectDate'));
const Details = lazy(() => import('./pages/Doctors/Details'));
const Payment = lazy(() => import('./pages/Doctors/Payment'));
const AppConfirmed = lazy(() => import('./pages/Doctors/AppConfirmed'));
const ReportView = lazy(() => import('./pages/Reports/ReportView'));
const UploadReport = lazy(() => import('./pages/Reports/UploadReport'));
const BloodNetwork = lazy(() => import('./pages/QuickActions/BloodNetwork'));
const AgreeTerms = lazy(() => import('./pages/FamilyHub/AgreeTerms'));
const AddMember = lazy(() => import('./pages/FamilyHub/AddMember'));
const ChooseAvatar = lazy(() => import('./pages/FamilyHub/ChooseAvatar'));
const FamilyProfile = lazy(() => import('./pages/FamilyHub/FamilyProfile'));
const FamilyAchievements = lazy(() => import('./pages/FamilyHub/FamilyAchievements'));
const FamilyChat = lazy(() => import('./pages/FamilyHub/FamilyChat'));
const SyncedAR = lazy(() => import('./pages/FamilyHub/SyncedAR'));
const AddReminder = lazy(() => import('./pages/QuickActions/AddReminder'));
const Goals = lazy(() => import('./pages/WellnessLifestyle/Goals'));
const Exercise = lazy(() => import('./pages/WellnessLifestyle/Exercise'));
const Mindfulness = lazy(() => import('./pages/WellnessLifestyle/Mindfulness'));
const AddExercise = lazy(() => import('./pages/WellnessLifestyle/AddExercise'));
const AddGoal = lazy(() => import('./pages/WellnessLifestyle/AddGoal'));

const TitleUpdater = () => {
  const location = useLocation();

  useEffect(() => {
    const titles = {
      '/home': 'Home',
      '/login': 'Login',
      '/signup': 'Join SYNCED',
      '/forgetpass': 'Reset Password',
      '/registration': 'Account Registration',
      '/confirmation': 'Verification',
      '/confirmed': 'Account Confirmed',
      '/createhealth': 'Setup Health ID',
      '/helpcenter': 'Help Center',
      '/helpcenter/complete-profile': 'Complete Profile',
      '/helpcenter/health-basics': 'Health Basics',
      '/helpcenter/blood-type-dna': 'Blood Type & DNA',
      '/helpcenter/allergies-conditions': 'Allergies & Conditions',
      '/helpcenter/complete-review': 'Complete & Review',
      '/settings': 'Settings',
      '/quickactions': 'Quick Actions',
      '/healthid': 'Your Health ID',
      '/wellness': 'Wellness & Focus',
      '/familyhub': 'Family Hub',
      '/emergency': 'Emergency Support',
      '/blood': 'Blood Network',
      '/appointments': 'My Appointments',
      '/personaldetails': 'Personal Details',
      '/settings/edit-profile': 'Edit Profile',
      '/medicinetracker/basic-information': 'Medicine Basic Info',
      '/medicinetracker/dosage-schedule': 'Medicine Dosage',
      '/medicinetracker/reminders': 'Medicine Reminders',
      '/medicinetracker/additional-details': 'Medicine Additional Details',
      '/doctors/profile': "Doctor's Profile",
      '/wellness/add-exercise': 'Track Workout',
      '/wellness/add-goal': 'Create New Goal'
    };

    const currentTitle = titles[location.pathname] || 'SYNCED';
    document.title = currentTitle === 'SYNCED' ? 'SYNCED' : `${currentTitle} | SYNCED`;
  }, [location]);

  return null;
};

const Routing = () => {
  return (
    <>
      <TitleUpdater />
      <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgetpass" element={<ForgetPass />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/confirmed" element={<Confirmed />} />

        {/* QuizHero Routes */}
        <Route path="/createhealth" element={<CreateHealthID />} />
        <Route path="/personalinfo" element={<PersonalInfo />} />
        <Route path="/physicalstats" element={<PhysicalStats />} />
        <Route path="/medicalhistory" element={<MedicalHistory/>} />
        <Route path="/lifestyle" element={<Lifestyle/>} />
        <Route path="/geneticinfo" element={<GeneticInfo/>} />
        <Route path="/emergencycontacts" element={<EmergencyContact/>} />
        <Route path="/allset" element={<AllSet/>} />

        {/* Core Quick Actions Routes */}
        <Route path="/quickactions" element={<QuickActions/>} />
        <Route path="/healthid" element={<HealthID/>} />
        <Route path="/medicine" element={<Medicine/>} />
        <Route path="/healthai" element={<HealthAI/>} />
        <Route path="/wellness" element={<WellnessPage/>} />
        <Route path="/familyhub" element={<FamilyHub/>} />
        <Route path="/addfamily" element={<AddFamily/>} />
        <Route path="/emergency" element={<Emergency/>} />
        <Route path="/blood" element={<BloodNetwork/>} />
        <Route path="/doctors" element={<Doctors/>} />
        <Route path="/mydoctors" element={<MyDoctors/>} />
        <Route path="/reports" element={<Reports/>} />
        <Route path="/appointments" element={<Appointments/>} />
        <Route path="/devices" element={<Devices/>} />
        <Route path="/devicedashboard" element={<DeviceDashboard/>} />
        <Route path="/successfullypaired" element={<SuccessfullyPaired/>} />
        <Route path="/syncingdevice" element={<SyncingDevices/>} />
        <Route path="/settings" element={<Settings/>} />
        <Route path="/security" element={<Security/>} />
        <Route path="/privacy" element={<Privacy/>} />
        <Route path="/notifications" element={<Notifications/>} />
        <Route path="/accessibility" element={<Accessibility/>} />
        <Route path="/preferences" element={<Preferences/>} />
        <Route path="/records" element={<Records/>} />
        <Route path="/personaldetails" element={<PersonalDetails/>} />
        <Route path="/addreminder" element={<AddReminder/>} />

        {/* Settings Sub-Routes */}
        <Route path="/settings/profile" element={<Profile/>} />
        <Route path="/settings/security" element={<SecurityDetails/>} />
        <Route path="/settings/accessibility" element={<AccessibilitySettings/>} />
        <Route path="/settings/preferences" element={<HealthPreferences/>} />
        <Route path="/settings/records" element={<MedicalRecords/>} />
        <Route path="/settings/appointments" element={<AppointmentSettings/>} />
        <Route path="/settings/devices" element={<ConnectedDevices/>} />
        <Route path="/settings/notifications" element={<NotificationSettings/>} />
        <Route path="/settings/privacy" element={<PrivacySettings/>} />
        <Route path="/settings/edit-profile" element={<EditProfile/>} />

        {/* Help Center Routes */}
        <Route path="/helpcenter" element={<HelpCenter/>} />
        <Route path="/helpcenter/complete-profile" element={<CompleteProfile/>} />
        <Route path="/helpcenter/health-basics" element={<HealthBasics/>} />
        <Route path="/helpcenter/blood-type-dna" element={<BloodTypeDNA/>} />
        <Route path="/helpcenter/allergies-conditions" element={<AllergiesConditions/>} />
        <Route path="/helpcenter/complete-review" element={<CompleteReview/>} />

        {/* Medicine Tracker Routes */}
        <Route path="/medicinetracker/basic-information" element={<BasicInformation/>} />
        <Route path="/medicinetracker/dosage-schedule" element={<DosageSchedule/>} />
        <Route path="/medicinetracker/reminders" element={<Reminders/>} />
        <Route path="/medicinetracker/additional-details" element={<AdditionalDetails/>} />

        {/* Wellness & Lifestyle Routes */}
        <Route path="/wellness/waterintake" element={<WaterIntake/>} />
        <Route path="/wellness/sleep" element={<SleepTracker/>} />
        <Route path="/wellness/nutrition" element={<Nutrition/>} />
        <Route path="/wellness/steps" element={<Steps/>} />
        <Route path="/wellness/mindfulness" element={<Mindfulness/>} />
        <Route path="/wellness/goals" element={<Goals/>} />
        <Route path="/wellness/exercise" element={<Exercise/>} />
        <Route path="/wellness/add-exercise" element={<AddExercise/>} />
        <Route path="/wellness/add-goal" element={<AddGoal/>} />

        {/* Doctor Routes */}
        <Route path="/doctors/profile" element={<DrProfile/>} />
        <Route path="/doctors/chat" element={<ChatDr/>} />
        <Route path="/doctors/select-date" element={<SelectDate/>} />
        <Route path="/doctors/details" element={<Details/>} />
        <Route path="/doctors/payment" element={<Payment/>} />
        <Route path="/doctors/confirmed" element={<AppConfirmed/>} />

        {/* Reports Routes */}
        <Route path="/reports/view" element={<ReportView/>} /> 
        <Route path="/reports/upload" element={<UploadReport/>} /> 

        {/* Family Hub Routes */}
        <Route path="/familyhub/agree-terms" element={<AgreeTerms/>} />
        <Route path="/familyhub/add-member" element={<AddMember/>} />
        <Route path="/familyhub/choose-avatar" element={<ChooseAvatar/>} />
        <Route path="/familyhub/family-profile/:id" element={<FamilyProfile/>} />
        <Route path="/familyhub/achievements" element={<FamilyAchievements/>} />
        <Route path="/familyhub/chat" element={<FamilyChat/>} />
        <Route path="/familyhub/chat/:id" element={<FamilyChat/>} />
        <Route path="/familyhub/ar" element={<SyncedAR/>} />


        <Route path="/*" element={<ErrorPage />} />

      </Routes>
      </Suspense>
    </>
  );
};

export default Routing;