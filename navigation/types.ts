import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Login: undefined; // Old login
  SignIn: undefined;
  SignUp: undefined;
  OTPVerification: { userId: string; value: string; otp: string; method: string };
};

export type MainTabParamList = {
  Home: undefined;
  Consultation: undefined;
  Shop: undefined;
  HealthRecords: undefined;
  Profile: undefined;
};

export type HomeStackParamList = {
  HomeDashboard: undefined;
};

export type ProfileStackParamList = {
  Profile: undefined;
  MyOrders: undefined;
  MedicalProfile: undefined;
  SavedVaidyas: undefined;
  PaymentMethods: undefined;
  PrivacySecurity: undefined;
  HelpCenter: undefined;
  AboutAmrutam: undefined;
};

export type ShopStackParamList = {
  ProductList: undefined;
  ProductDetails: { productId: number };
  Cart: undefined;
  Checkout: undefined;
  ThankYou: { orderId: string };
};

export type HealthRecordsStackParamList = {
  RecordsList: undefined;
  RecordDetails: { recordId: string };
};

export type ConsultationStackParamList = {
  DoctorList: undefined;
  DoctorDetails: { doctorId: string };
  AvailableSlots: { doctorId: string };
  BookingConfirmation: { doctorId: string; slot: any };
  BookingSuccess: { bookingId: string };
  BookingDetails: { bookingId: string };
  MyAppointments: undefined;
  VideoConsultation: { appointmentId: string };
};
