import axios from 'axios';

// Spoonacular API 설정
// https://spoonacular.com/food-api/console 에서 무료 API 키 발급
const SPOONACULAR_API_KEY = '8f3540a7ae5643f8a114bc1293b1dd00';
const BASE_URL = 'https://api.spoonacular.com';

/**
 * 재료 기반 레시피 검색
 * @param {Array} ingredients - 사용자가 가진 재료 배열 ['계란', '양파', '우유']
 * @param {number} number - 가져올 레시피 개수 (기본 10개)
 * @returns {Array} 매칭된 레시피 목록
 */
export const searchRecipesByIngredients = async (ingredients, number = 10) => {
	try {
		const ingredientsStr = ingredients.join(',');

		const response = await axios.get(`${BASE_URL}/recipes/findByIngredients`, {
			params: {
				apiKey: SPOONACULAR_API_KEY,
				ingredients: ingredientsStr,
				number: number,
				ranking: 1, // 1 = 재료 매칭 우선, 2 = 최소 부족 재료 우선
				ignorePantry: true,
			},
		});

		// Spoonacular 응답을 우리 앱 형식으로 변환
		const recipes = response.data.map((recipe) => ({
			id: recipe.id,
			title: recipe.title,
			image: recipe.image,
			usedIngredientCount: recipe.usedIngredientCount,
			missedIngredientCount: recipe.missedIngredientCount,
			missedIngredients: recipe.missedIngredients.map((ing) => ing.name),
			usedIngredients: recipe.usedIngredients.map((ing) => ing.name),
			// 매칭 점수 계산 (0-100)
			matchScore: Math.round((recipe.usedIngredientCount / (recipe.usedIngredientCount + recipe.missedIngredientCount)) * 100),
			totalIngredients: recipe.usedIngredientCount + recipe.missedIngredientCount,
			missingIngredients: recipe.missedIngredientCount,
		}));

		return recipes;
	} catch (error) {
		console.error('레시피 검색 실패:', error.response?.data || error.message);
		throw error;
	}
};

/**
 * 레시피 상세 정보 가져오기
 * @param {number} recipeId - 레시피 ID
 */
export const getRecipeDetails = async (recipeId) => {
	try {
		const response = await axios.get(`${BASE_URL}/recipes/${recipeId}/information`, {
			params: {
				apiKey: SPOONACULAR_API_KEY,
				includeNutrition: false,
			},
		});

		const recipe = response.data;

		return {
			id: recipe.id,
			title: recipe.title,
			image: recipe.image,
			cookTime: recipe.readyInMinutes,
			servings: recipe.servings,
			ingredients: recipe.extendedIngredients.map((ing) => ({
				name: ing.name,
				amount: ing.amount,
				unit: ing.unit,
				original: ing.original,
			})),
			instructions: recipe.instructions,
			steps: recipe.analyzedInstructions[0]?.steps.map((step) => step.step) || [],
			sourceUrl: recipe.sourceUrl,
		};
	} catch (error) {
		console.error('레시피 상세 정보 가져오기 실패:', error.response?.data || error.message);
		throw error;
	}
};

/**
 * 키워드로 레시피 검색
 * @param {string} query - 검색 키워드
 * @param {number} number - 가져올 레시피 개수
 */
export const searchRecipesByQuery = async (query, number = 10) => {
	try {
		const response = await axios.get(`${BASE_URL}/recipes/complexSearch`, {
			params: {
				apiKey: SPOONACULAR_API_KEY,
				query: query,
				number: number,
				addRecipeInformation: true,
			},
		});

		const recipes = response.data.results.map((recipe) => ({
			id: recipe.id,
			title: recipe.title,
			image: recipe.image,
			cookTime: recipe.readyInMinutes,
			servings: recipe.servings,
			totalIngredients: recipe.nutrition?.ingredients?.length || 0,
		}));

		return recipes;
	} catch (error) {
		console.error('레시피 검색 실패:', error.response?.data || error.message);
		throw error;
	}
};

/**
 * 재료 자동 파싱 (텍스트 → 구조화된 재료)
 * @param {string} ingredientText - "계란 3개, 양파 1개"
 */
export const parseIngredients = async (ingredientText) => {
	try {
		const response = await axios.post(`${BASE_URL}/recipes/parseIngredients`, `ingredientList=${encodeURIComponent(ingredientText)}`, {
			params: {
				apiKey: SPOONACULAR_API_KEY,
				servings: 1,
			},
			headers: {
				'Content-Type': 'application/x-www-form-urlencoded',
			},
		});

		return response.data.map((ing) => ({
			name: ing.name,
			amount: ing.amount,
			unit: ing.unit,
			original: ing.original,
		}));
	} catch (error) {
		console.error('재료 파싱 실패:', error.response?.data || error.message);
		throw error;
	}
};

/**
 * 랜덤 레시피 가져오기
 * @param {number} number - 가져올 개수
 */
export const getRandomRecipes = async (number = 10) => {
	try {
		const response = await axios.get(`${BASE_URL}/recipes/random`, {
			params: {
				apiKey: SPOONACULAR_API_KEY,
				number: number,
			},
		});

		const recipes = response.data.recipes.map((recipe) => ({
			id: recipe.id,
			title: recipe.title,
			image: recipe.image,
			cookTime: recipe.readyInMinutes,
			servings: recipe.servings,
			ingredients: recipe.extendedIngredients.map((ing) => ing.name),
			totalIngredients: recipe.extendedIngredients.length,
		}));

		return recipes;
	} catch (error) {
		console.error('랜덤 레시피 가져오기 실패:', error.response?.data || error.message);
		throw error;
	}
};
