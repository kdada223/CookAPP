import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, Image, TextInput, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';

// 더미 레시피 데이터 (실제로는 API에서 가져옴)
const DUMMY_RECIPES = [
	{
		id: 1,
		title: '김치볶음밥',
		image: 'https://via.placeholder.com/400x300/FF6B6B/FFFFFF?text=김치볶음밥',
		cookTime: 15,
		servings: 2,
		matchScore: 95,
		missingIngredients: 0,
		totalIngredients: 5,
		ingredients: ['밥', '김치', '계란', '참기름', '김'],
	},
	{
		id: 2,
		title: '계란말이',
		image: 'https://via.placeholder.com/400x300/4ECDC4/FFFFFF?text=계란말이',
		cookTime: 10,
		servings: 2,
		matchScore: 88,
		missingIngredients: 1,
		totalIngredients: 3,
		ingredients: ['계란', '당근', '소금'],
	},
	{
		id: 3,
		title: '된장찌개',
		image: 'https://via.placeholder.com/400x300/FDCB6E/FFFFFF?text=된장찌개',
		cookTime: 25,
		servings: 3,
		matchScore: 82,
		missingIngredients: 2,
		totalIngredients: 8,
		ingredients: ['된장', '두부', '호박', '양파', '파', '다시마', '멸치', '고추'],
	},
	{
		id: 4,
		title: '토마토 파스타',
		image: 'https://via.placeholder.com/400x300/FF7675/FFFFFF?text=토마토파스타',
		cookTime: 20,
		servings: 2,
		matchScore: 76,
		missingIngredients: 3,
		totalIngredients: 7,
		ingredients: ['파스타면', '토마토', '마늘', '올리브유', '바질', '파마산치즈', '소금'],
	},
	{
		id: 5,
		title: '불고기',
		image: 'https://via.placeholder.com/400x300/A29BFE/FFFFFF?text=불고기',
		cookTime: 30,
		servings: 4,
		matchScore: 70,
		missingIngredients: 4,
		totalIngredients: 10,
		ingredients: ['소고기', '양파', '파', '간장', '설탕', '마늘', '배', '참기름', '후추', '깨'],
	},
	{
		id: 6,
		title: '샐러드',
		image: 'https://via.placeholder.com/400x300/55EFC4/FFFFFF?text=샐러드',
		cookTime: 5,
		servings: 1,
		matchScore: 65,
		missingIngredients: 2,
		totalIngredients: 6,
		ingredients: ['양상추', '토마토', '오이', '올리브유', '레몬', '소금'],
	},
	{
		id: 7,
		title: '치킨볶음',
		image: 'https://via.placeholder.com/400x300/FD79A8/FFFFFF?text=치킨볶음',
		cookTime: 18,
		servings: 2,
		matchScore: 60,
		missingIngredients: 3,
		totalIngredients: 8,
		ingredients: ['닭고기', '양파', '파프리카', '간장', '고추장', '마늘', '생강', '참기름'],
	},
	{
		id: 8,
		title: '미역국',
		image: 'https://via.placeholder.com/400x300/74B9FF/FFFFFF?text=미역국',
		cookTime: 20,
		servings: 3,
		matchScore: 55,
		missingIngredients: 2,
		totalIngredients: 5,
		ingredients: ['미역', '소고기', '참기름', '국간장', '마늘'],
	},
];

export default function RecipeListScreen({ navigation }) {
	const [searchQuery, setSearchQuery] = useState('');
	const [selectedFilter, setSelectedFilter] = useState('전체');
	const [recipes, setRecipes] = useState(DUMMY_RECIPES);
	const [loading, setLoading] = useState(false);

	const filters = ['전체', '빠른 조리', '간단한', '건강한', '채식'];

	// TODO: 나중에 Firebase나 크롤링 데이터로 교체
	// useEffect(() => {
	//   loadRecipesFromDatabase();
	// }, []);

	const filteredRecipes = recipes.filter((recipe) => recipe.title.toLowerCase().includes(searchQuery.toLowerCase()));

	return (
		<SafeAreaView style={styles.container}>
			{/* Header */}
			<View style={styles.header}>
				<TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
					<Ionicons name='arrow-back' size={24} color={colors.textPrimary} />
				</TouchableOpacity>
				<Text style={styles.headerTitle}>레시피</Text>
				<TouchableOpacity style={styles.filterButton}>
					<Ionicons name='options-outline' size={24} color={colors.textPrimary} />
				</TouchableOpacity>
			</View>

			{/* Search Bar */}
			<View style={styles.searchContainer}>
				<Ionicons name='search' size={20} color={colors.textLight} style={styles.searchIcon} />
				<TextInput style={styles.searchInput} placeholder='레시피 검색...' placeholderTextColor={colors.textLight} value={searchQuery} onChangeText={setSearchQuery} />
				{searchQuery.length > 0 && (
					<TouchableOpacity onPress={() => setSearchQuery('')}>
						<Ionicons name='close-circle' size={20} color={colors.textLight} />
					</TouchableOpacity>
				)}
			</View>

			{/* Filter Chips */}
			<ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer} contentContainerStyle={styles.filterContent}>
				{filters.map((filter) => (
					<TouchableOpacity key={filter} style={[styles.filterChip, selectedFilter === filter && styles.filterChipActive]} onPress={() => setSelectedFilter(filter)}>
						<Text style={[styles.filterText, selectedFilter === filter && styles.filterTextActive]}>{filter}</Text>
					</TouchableOpacity>
				))}
			</ScrollView>

			{/* Recipe List */}
			{loading ? (
				<View style={styles.loadingContainer}>
					<ActivityIndicator size='large' color={colors.primary} />
					<Text style={styles.loadingText}>레시피를 불러오는 중...</Text>
				</View>
			) : (
				<ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.recipeListContent}>
					<Text style={styles.resultCount}>{filteredRecipes.length}개의 레시피를 찾았어요</Text>

					{filteredRecipes.map((recipe) => (
						<TouchableOpacity key={recipe.id} style={styles.recipeCard} onPress={() => navigation.navigate('RecipeDetail', { recipe })} activeOpacity={0.9}>
							<Image source={{ uri: recipe.image }} style={styles.recipeImage} resizeMode='cover' />

							{/* Match Score Badge */}
							<View style={styles.matchBadge}>
								<Ionicons name='checkmark-circle' size={16} color={colors.white} />
								<Text style={styles.matchText}>{recipe.matchScore}% 매칭</Text>
							</View>

							<View style={styles.recipeContent}>
								<Text style={styles.recipeTitle}>{recipe.title}</Text>

								<View style={styles.recipeMetaRow}>
									<View style={styles.metaItem}>
										<Ionicons name='time-outline' size={16} color={colors.textSecondary} />
										<Text style={styles.metaText}>{recipe.cookTime}분</Text>
									</View>

									<View style={styles.metaItem}>
										<Ionicons name='person-outline' size={16} color={colors.textSecondary} />
										<Text style={styles.metaText}>{recipe.servings}인분</Text>
									</View>

									<View style={styles.metaItem}>
										<Ionicons name='nutrition-outline' size={16} color={colors.textSecondary} />
										<Text style={styles.metaText}>{recipe.totalIngredients}개</Text>
									</View>
								</View>

								{/* Ingredients Preview */}
								<View style={styles.ingredientsPreview}>
									<Text style={styles.ingredientsText}>
										{recipe.ingredients.slice(0, 3).join(', ')}
										{recipe.ingredients.length > 3 && '...'}
									</Text>
								</View>

								{/* Missing Ingredients */}
								{recipe.missingIngredients > 0 ? (
									<View style={styles.missingContainer}>
										<Ionicons name='alert-circle-outline' size={14} color={colors.warning} />
										<Text style={styles.missingText}>{recipe.missingIngredients}개 재료 부족</Text>
									</View>
								) : (
									<View style={styles.completeContainer}>
										<Ionicons name='checkmark-circle' size={14} color={colors.success} />
										<Text style={styles.completeText}>모든 재료 보유</Text>
									</View>
								)}
							</View>
						</TouchableOpacity>
					))}

					<View style={styles.bottomSpacing} />
				</ScrollView>
			)}
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: colors.background,
	},
	header: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		paddingHorizontal: 20,
		paddingVertical: 16,
		backgroundColor: colors.white,
		borderBottomWidth: 1,
		borderBottomColor: colors.lightGray,
	},
	backButton: {
		padding: 4,
	},
	headerTitle: {
		fontSize: 18,
		fontWeight: '700',
		color: colors.textPrimary,
	},
	filterButton: {
		padding: 4,
	},
	searchContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: colors.white,
		marginHorizontal: 20,
		marginTop: 16,
		marginBottom: 12,
		paddingHorizontal: 16,
		paddingVertical: 12,
		borderRadius: 12,
		borderWidth: 1,
		borderColor: colors.lightGray,
	},
	searchIcon: {
		marginRight: 8,
	},
	searchInput: {
		flex: 1,
		fontSize: 15,
		color: colors.textPrimary,
	},
	filterContainer: {
		maxHeight: 50,
	},
	filterContent: {
		paddingHorizontal: 20,
		paddingVertical: 8,
		gap: 8,
	},
	filterChip: {
		paddingHorizontal: 16,
		paddingVertical: 8,
		borderRadius: 20,
		backgroundColor: colors.white,
		borderWidth: 1,
		borderColor: colors.lightGray,
		marginRight: 8,
	},
	filterChipActive: {
		backgroundColor: colors.primary,
		borderColor: colors.primary,
	},
	filterText: {
		fontSize: 14,
		fontWeight: '600',
		color: colors.textSecondary,
	},
	filterTextActive: {
		color: colors.white,
	},
	recipeListContent: {
		paddingHorizontal: 20,
		paddingTop: 16,
	},
	resultCount: {
		fontSize: 14,
		fontWeight: '600',
		color: colors.textSecondary,
		marginBottom: 16,
	},
	recipeCard: {
		backgroundColor: colors.white,
		borderRadius: 20,
		marginBottom: 20,
		overflow: 'hidden',
		shadowColor: colors.cardShadow,
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.15,
		shadowRadius: 12,
		elevation: 4,
	},
	recipeImage: {
		width: '100%',
		height: 200,
		backgroundColor: colors.lightGray,
	},
	matchBadge: {
		position: 'absolute',
		top: 12,
		right: 12,
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: 'rgba(45, 52, 54, 0.85)',
		paddingHorizontal: 12,
		paddingVertical: 6,
		borderRadius: 20,
		gap: 4,
	},
	matchText: {
		fontSize: 12,
		fontWeight: '700',
		color: colors.white,
	},
	recipeContent: {
		padding: 16,
	},
	recipeTitle: {
		fontSize: 20,
		fontWeight: '700',
		color: colors.textPrimary,
		marginBottom: 12,
	},
	recipeMetaRow: {
		flexDirection: 'row',
		gap: 16,
		marginBottom: 12,
	},
	metaItem: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 4,
	},
	metaText: {
		fontSize: 13,
		color: colors.textSecondary,
		fontWeight: '500',
	},
	ingredientsPreview: {
		backgroundColor: colors.background,
		padding: 10,
		borderRadius: 8,
		marginBottom: 10,
	},
	ingredientsText: {
		fontSize: 13,
		color: colors.textSecondary,
		lineHeight: 18,
	},
	missingContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 4,
	},
	missingText: {
		fontSize: 13,
		color: colors.warning,
		fontWeight: '600',
	},
	completeContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 4,
	},
	completeText: {
		fontSize: 13,
		color: colors.success,
		fontWeight: '600',
	},
	bottomSpacing: {
		height: 20,
	},
	loadingContainer: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		paddingVertical: 60,
	},
	loadingText: {
		marginTop: 12,
		fontSize: 14,
		color: colors.textSecondary,
	},
});
