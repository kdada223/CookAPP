import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// Firebase 설정
// https://console.firebase.google.com/ 에서 프로젝트 생성 후 설정 복사
const firebaseConfig = {
	apiKey: 'YOUR_FIREBASE_API_KEY',
	authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
	projectId: 'YOUR_PROJECT_ID',
	storageBucket: 'YOUR_PROJECT_ID.appspot.com',
	messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
	appId: 'YOUR_APP_ID',
};

// Firebase 초기화
const app = initializeApp(firebaseConfig);

// Firebase Authentication
export const auth = getAuth(app);

export default app;
