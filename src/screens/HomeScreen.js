import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';

export default function HomeScreen({ navigation }) {
	const quickActions = [
		{ id: 1, icon: 'text-outline', title: '텍스트 입력', color: colors.primary },
		{ id: 2, icon: 'camera-outline', title: '사진 촬영', color: colors.secondary },
		{ id: 3, icon: 'barcode-outline', title: '바코드 스캔', color: colors.accent },
	];

	const recentRecipes = [
		{ id: 1, title: '김치볶음밥', time: '15분', ingredients: 5 },
		{ id: 2, title: '된장찌개', time: '25분', ingredients: 7 },
		{ id: 3, title: '계란말이', time: '10분', ingredients: 3 },
	];

	return (
		<SafeAreaView style={styles.container}>
			<ScrollView showsVerticalScrollIndicator={false}>
				{/* Header */}
				<View style={styles.header}>
					<View>
						<Text style={styles.greeting}>안녕하세요 👋</Text>
						<Text style={styles.subtitle}>오늘은 무엇을 만들까요?</Text>
					</View>
					<TouchableOpacity style={styles.profileButton}>
						<Ionicons name='person-circle-outline' size={40} color={colors.primary} />
					</TouchableOpacity>
				</View>

				{/* Quick Actions */}
				<View style={styles.section}>
					<Text style={styles.sectionTitle}>재료 추가하기</Text>
					<View style={styles.quickActionsContainer}>
						{quickActions.map((action) => (
							<TouchableOpacity key={action.id} style={styles.actionCard} onPress={() => navigation.navigate('AddIngredient', { method: action.title })}>
								<View style={[styles.iconCircle, { backgroundColor: action.color + '20' }]}>
									<Ionicons name={action.icon} size={28} color={action.color} />
								</View>
								<Text style={styles.actionTitle}>{action.title}</Text>
							</TouchableOpacity>
						))}
					</View>
				</View>

				{/* Browse Recipes Button */}
				<TouchableOpacity style={styles.browseButton} onPress={() => navigation.navigate('RecipeList')}>
					<Ionicons name='search-outline' size={24} color={colors.white} />
					<Text style={styles.browseButtonText}>레시피 둘러보기</Text>
					<Ionicons name='arrow-forward' size={20} color={colors.white} />
				</TouchableOpacity>

				{/* Recent Recipes */}
				<View style={styles.section}>
					<View style={styles.sectionHeader}>
						<Text style={styles.sectionTitle}>최근 레시피</Text>
						<TouchableOpacity onPress={() => navigation.navigate('RecipeList')}>
							<Text style={styles.seeAllText}>전체보기</Text>
						</TouchableOpacity>
					</View>
					{recentRecipes.map((recipe) => (
						<TouchableOpacity key={recipe.id} style={styles.recipeCard} onPress={() => navigation.navigate('RecipeDetail', { recipe })}>
							<View style={styles.recipeIcon}>
								<Ionicons name='restaurant' size={24} color={colors.primary} />
							</View>
							<View style={styles.recipeInfo}>
								<Text style={styles.recipeTitle}>{recipe.title}</Text>
								<View style={styles.recipeMetaContainer}>
									<View style={styles.recipeMeta}>
										<Ionicons name='time-outline' size={14} color={colors.textSecondary} />
										<Text style={styles.recipeMetaText}>{recipe.time}</Text>
									</View>
									<View style={styles.recipeMeta}>
										<Ionicons name='nutrition-outline' size={14} color={colors.textSecondary} />
										<Text style={styles.recipeMetaText}>{recipe.ingredients}개 재료</Text>
									</View>
								</View>
							</View>
							<Ionicons name='chevron-forward' size={20} color={colors.gray} />
						</TouchableOpacity>
					))}
				</View>

				{/* Pantry Quick Access */}
				<TouchableOpacity style={styles.pantryCard} onPress={() => navigation.navigate('Pantry')}>
					<View style={styles.pantryContent}>
						<Ionicons name='cube-outline' size={32} color={colors.secondary} />
						<View style={styles.pantryTextContainer}>
							<Text style={styles.pantryTitle}>내 판토리</Text>
							<Text style={styles.pantrySubtitle}>저장된 재료 확인하기</Text>
						</View>
					</View>
					<Ionicons name='chevron-forward' size={24} color={colors.gray} />
				</TouchableOpacity>
			</ScrollView>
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
		paddingTop: 20,
		paddingBottom: 10,
	},
	greeting: {
		fontSize: 28,
		fontWeight: '700',
		color: colors.textPrimary,
	},
	subtitle: {
		fontSize: 16,
		color: colors.textSecondary,
		marginTop: 4,
	},
	profileButton: {
		padding: 4,
	},
	section: {
		marginTop: 30,
		paddingHorizontal: 20,
	},
	sectionHeader: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: 16,
	},
	sectionTitle: {
		fontSize: 20,
		fontWeight: '700',
		color: colors.textPrimary,
	},
	seeAllText: {
		fontSize: 14,
		color: colors.primary,
		fontWeight: '600',
	},
	quickActionsContainer: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		marginTop: 16,
	},
	actionCard: {
		flex: 1,
		backgroundColor: colors.white,
		borderRadius: 16,
		padding: 20,
		marginHorizontal: 4,
		alignItems: 'center',
		shadowColor: colors.cardShadow,
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.1,
		shadowRadius: 8,
		elevation: 3,
	},
	iconCircle: {
		width: 56,
		height: 56,
		borderRadius: 28,
		justifyContent: 'center',
		alignItems: 'center',
		marginBottom: 12,
	},
	actionTitle: {
		fontSize: 13,
		fontWeight: '600',
		color: colors.textPrimary,
		textAlign: 'center',
	},
	browseButton: {
		flexDirection: 'row',
		backgroundColor: colors.primary,
		marginHorizontal: 20,
		marginTop: 24,
		padding: 18,
		borderRadius: 16,
		alignItems: 'center',
		justifyContent: 'center',
		shadowColor: colors.primary,
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.3,
		shadowRadius: 8,
		elevation: 5,
	},
	browseButtonText: {
		fontSize: 16,
		fontWeight: '700',
		color: colors.white,
		marginLeft: 12,
		marginRight: 8,
		flex: 1,
	},
	recipeCard: {
		flexDirection: 'row',
		backgroundColor: colors.white,
		borderRadius: 16,
		padding: 16,
		marginBottom: 12,
		alignItems: 'center',
		shadowColor: colors.cardShadow,
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.1,
		shadowRadius: 8,
		elevation: 2,
	},
	recipeIcon: {
		width: 48,
		height: 48,
		borderRadius: 24,
		backgroundColor: colors.primaryLight,
		justifyContent: 'center',
		alignItems: 'center',
		marginRight: 12,
	},
	recipeInfo: {
		flex: 1,
	},
	recipeTitle: {
		fontSize: 16,
		fontWeight: '600',
		color: colors.textPrimary,
		marginBottom: 6,
	},
	recipeMetaContainer: {
		flexDirection: 'row',
		gap: 16,
	},
	recipeMeta: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 4,
	},
	recipeMetaText: {
		fontSize: 13,
		color: colors.textSecondary,
	},
	pantryCard: {
		flexDirection: 'row',
		backgroundColor: colors.secondaryLight,
		marginHorizontal: 20,
		marginTop: 24,
		marginBottom: 30,
		padding: 20,
		borderRadius: 16,
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	pantryContent: {
		flexDirection: 'row',
		alignItems: 'center',
		flex: 1,
	},
	pantryTextContainer: {
		marginLeft: 16,
	},
	pantryTitle: {
		fontSize: 18,
		fontWeight: '700',
		color: colors.textPrimary,
	},
	pantrySubtitle: {
		fontSize: 14,
		color: colors.textSecondary,
		marginTop: 2,
	},
});
