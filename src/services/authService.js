import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, updateProfile } from 'firebase/auth';
import { auth } from '../config/firebase';

/**
 * 회원가입
 */
export const signUp = async (email, password, displayName) => {
	try {
		const userCredential = await createUserWithEmailAndPassword(auth, email, password);
		const user = userCredential.user;

		// 프로필 업데이트
		if (displayName) {
			await updateProfile(user, { displayName });
		}

		return user;
	} catch (error) {
		console.error('회원가입 실패:', error);
		throw error;
	}
};

/**
 * 로그인
 */
export const signIn = async (email, password) => {
	try {
		const userCredential = await signInWithEmailAndPassword(auth, email, password);
		return userCredential.user;
	} catch (error) {
		console.error('로그인 실패:', error);
		throw error;
	}
};

/**
 * 로그아웃
 */
export const logOut = async () => {
	try {
		await signOut(auth);
	} catch (error) {
		console.error('로그아웃 실패:', error);
		throw error;
	}
};

/**
 * 현재 사용자 정보 가져오기
 */
export const getCurrentUser = () => {
	return auth.currentUser;
};

/**
 * 사용자 인증 상태 변경 감지
 */
export const onAuthChange = (callback) => {
	return onAuthStateChanged(auth, callback);
};
