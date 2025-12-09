# Cook-App 백엔드 설정 가이드

## 📋 아키텍처 개요

```
┌─────────────────────────────────────────┐
│         React Native App (Expo)         │
├─────────────────────────────────────────┤
│  Firebase Auth (로그인/회원가입)          │
│  Spoonacular API (레시피 검색)           │
│  AsyncStorage (로컬 판토리 저장)         │
└─────────────────────────────────────────┘
```

### 사용 기술:

- **Firebase Authentication**: 로그인, 회원가입
- **Spoonacular API**: 레시피 데이터 (재료 기반 검색)
- **AsyncStorage**: 사용자 판토리 로컬 저장

---

## 🔥 Firebase 설정

### 1. Firebase 프로젝트 생성

1. [Firebase Console](https://console.firebase.google.com/) 접속
2. "프로젝트 추가" 클릭
3. 프로젝트 이름: `cook-app` (또는 원하는 이름)
4. Google 애널리틱스: 선택 사항

### 2. Firebase 앱 추가

1. 프로젝트 개요 → 웹 앱 추가 (</> 아이콘)
2. 앱 닉네임: `Cook App`
3. Firebase SDK 구성 코드 복사

### 3. Authentication 활성화

1. 왼쪽 메뉴 → Authentication → 시작하기
2. 로그인 방법 탭 → 이메일/비밀번호 활성화

### 4. 설정 적용

`src/config/firebase.js` 파일을 열고 Firebase 설정 붙여넣기:

```javascript
const firebaseConfig = {
	apiKey: '복사한_API_KEY',
	authDomain: '프로젝트ID.firebaseapp.com',
	projectId: '프로젝트ID',
	storageBucket: '프로젝트ID.appspot.com',
	messagingSenderId: '메시징_ID',
	appId: '앱_ID',
};
```

---

## 🍳 Spoonacular API 설정

### 1. API 키 발급

1. [Spoonacular API](https://spoonacular.com/food-api) 접속
2. "Get Access" → 무료 플랜 선택
3. 회원가입 (RapidAPI 계정)
4. API 키 복사

### 2. 무료 플랜 제한

- **150 requests/day**
- 재료 기반 검색, 레시피 상세 정보 제공

### 3. 설정 적용

`src/services/spoonacularApi.js` 파일 수정:

```javascript
const SPOONACULAR_API_KEY = '복사한_API_키';
```

---

## 🚀 API 사용 방법

### RecipeListScreen에서 API 활성화

`src/screens/RecipeListScreen.js` 파일에서:

```javascript
const [useApi, setUseApi] = useState(true); // false → true로 변경
```

### 주요 API 함수

#### 1. 재료 기반 레시피 검색

```javascript
import { searchRecipesByIngredients } from '../services/spoonacularApi';

const userIngredients = ['계란', '양파', '김치'];
const recipes = await searchRecipesByIngredients(userIngredients, 10);
```

#### 2. 레시피 상세 정보

```javascript
import { getRecipeDetails } from '../services/spoonacularApi';

const details = await getRecipeDetails(recipeId);
// 포함: 조리 시간, 재료, 조리 순서
```

#### 3. 재료 자동 파싱

```javascript
import { parseIngredients } from '../services/spoonacularApi';

const text = '계란 3개, 양파 1개';
const parsed = await parseIngredients(text);
// 결과: [{ name: '계란', amount: 3, unit: '개' }, ...]
```

---

## 📦 데이터 흐름

### 레시피 검색 플로우

```
1. 사용자가 판토리에 재료 추가
   ↓
2. AsyncStorage에 로컬 저장
   ↓
3. 레시피 목록 화면에서 재료 로드
   ↓
4. Spoonacular API로 재료 기반 검색
   ↓
5. 매칭 점수 계산 (보유 재료 / 전체 재료)
   ↓
6. 레시피 목록 표시 (매칭 순 정렬)
```

### 인증 플로우

```
1. 사용자가 이메일/비밀번호 입력
   ↓
2. Firebase Authentication으로 로그인
   ↓
3. JWT 토큰 발급
   ↓
4. 로컬에 사용자 정보 저장
   ↓
5. 앱 재시작 시 자동 로그인
```

---

## 🧪 테스트 방법

### 1. 더미 데이터로 테스트 (기본)

```javascript
const [useApi, setUseApi] = useState(false);
```

### 2. API로 전환

```javascript
const [useApi, setUseApi] = useState(true);
```

### 3. 로그 확인

```javascript
// 브라우저 콘솔 또는 Expo 터미널에서 확인
console.log('API 응답:', recipes);
```

---

## 💰 비용 (무료 플랜 기준)

| 서비스           | 무료 한도   | 비용   |
| ---------------- | ----------- | ------ |
| Firebase Auth    | 무제한      | 무료   |
| Firebase Hosting | 10GB        | 무료   |
| Spoonacular API  | 150 req/day | 무료   |
| **총합**         | -           | **$0** |

---

## 🔄 향후 확장 가능성

### 1. 유료 전환 시

- Spoonacular Pro: $149/month (5000 req/day)
- Firebase Blaze: 사용량 기반

### 2. 자체 레시피 DB 구축

- Firestore에 레시피 저장
- 관리자가 직접 레시피 추가
- Spoonacular 의존도 감소

### 3. 하이브리드 방식

- 기본 레시피: Spoonacular API
- 추천/인기 레시피: Firestore에 캐싱
- 사용자 업로드 레시피: Firestore

---

## 📞 문제 해결

### Firebase 연결 실패

- Firebase 설정 확인
- 인터넷 연결 확인
- Firebase Console에서 앱 등록 확인

### Spoonacular API 오류

- API 키 확인
- 일일 한도 (150회) 확인
- 요청 형식 확인

### CORS 오류 (웹 개발 시)

- Expo 앱에서는 발생하지 않음
- 웹 브라우저 테스트 시 백엔드 프록시 필요

---

## ✅ 체크리스트

- [ ] Firebase 프로젝트 생성
- [ ] Firebase Authentication 활성화
- [ ] Firebase 설정 코드 적용
- [ ] Spoonacular API 키 발급
- [ ] API 키 적용
- [ ] `useApi = true` 설정
- [ ] 앱 재시작 후 테스트

---

## 📚 참고 문서

- [Firebase Docs](https://firebase.google.com/docs)
- [Spoonacular API Docs](https://spoonacular.com/food-api/docs)
- [React Native Firebase](https://rnfirebase.io/)
