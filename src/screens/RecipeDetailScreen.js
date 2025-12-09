import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, Image, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';

export default function RecipeDetailScreen({ navigation, route }) {
	const { recipe } = route.params;
	const [isFavorite, setIsFavorite] = useState(false);

	const steps = ['재료를 준비합니다', '중간 불에서 팬을 달굽니다', '재료를 넣고 볶습니다', '간을 맞추고 완성합니다'];

	const handleAddToShoppingList = () => {
		Alert.alert('장보기 목록', '부족한 재료가 장보기 목록에 추가되었습니다');
	};

	const handleStartCooking = () => {
		Alert.alert('조리 시작', '타이머 기능은 곧 추가될 예정입니다');
	};

	return (
		<SafeAreaView style={styles.container}>
			{/* Header */}
			<View style={styles.header}>
				<TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
					<Ionicons name='arrow-back' size={24} color={colors.white} />
				</TouchableOpacity>
				<TouchableOpacity onPress={() => setIsFavorite(!isFavorite)} style={styles.favoriteButton}>
					<Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={24} color={isFavorite ? colors.error : colors.white} />
				</TouchableOpacity>
			</View>

			<ScrollView showsVerticalScrollIndicator={false}>
				{/* Recipe Image */}
				<Image source={{ uri: recipe.image }} style={styles.heroImage} resizeMode='cover' />

				{/* Main Info */}
				<View style={styles.mainInfo}>
					<Text style={styles.title}>{recipe.title}</Text>

					<View style={styles.metaRow}>
						<View style={styles.metaCard}>
							<Ionicons name='time' size={20} color={colors.primary} />
							<Text style={styles.metaLabel}>조리시간</Text>
							<Text style={styles.metaValue}>{recipe.cookTime}분</Text>
						</View>

						<View style={styles.metaCard}>
							<Ionicons name='people' size={20} color={colors.secondary} />
							<Text style={styles.metaLabel}>인분</Text>
							<Text style={styles.metaValue}>{recipe.servings}인분</Text>
						</View>

						<View style={styles.metaCard}>
							<Ionicons name='star' size={20} color={colors.accent} />
							<Text style={styles.metaLabel}>매칭도</Text>
							<Text style={styles.metaValue}>{recipe.matchScore}%</Text>
						</View>
					</View>
				</View>

				{/* Ingredients Section */}
				<View style={styles.section}>
					<Text style={styles.sectionTitle}>재료 ({recipe.totalIngredients}개)</Text>

					{recipe.ingredients.map((ingredient, index) => (
						<View key={index} style={styles.ingredientRow}>
							<View style={styles.ingredientDot}>
								<Ionicons name={index < recipe.totalIngredients - recipe.missingIngredients ? 'checkmark-circle' : 'close-circle'} size={20} color={index < recipe.totalIngredients - recipe.missingIngredients ? colors.success : colors.error} />
							</View>
							<Text style={[styles.ingredientText, index >= recipe.totalIngredients - recipe.missingIngredients && styles.missingIngredient]}>{ingredient}</Text>
							{index >= recipe.totalIngredients - recipe.missingIngredients && (
								<View style={styles.missingBadge}>
									<Text style={styles.missingBadgeText}>부족</Text>
								</View>
							)}
						</View>
					))}

					{recipe.missingIngredients > 0 && (
						<TouchableOpacity style={styles.shoppingButton} onPress={handleAddToShoppingList}>
							<Ionicons name='cart-outline' size={20} color={colors.primary} />
							<Text style={styles.shoppingButtonText}>부족한 재료 장보기 목록에 추가</Text>
						</TouchableOpacity>
					)}
				</View>

				{/* Steps Section */}
				<View style={styles.section}>
					<Text style={styles.sectionTitle}>조리 과정</Text>

					{steps.map((step, index) => (
						<View key={index} style={styles.stepRow}>
							<View style={styles.stepNumber}>
								<Text style={styles.stepNumberText}>{index + 1}</Text>
							</View>
							<Text style={styles.stepText}>{step}</Text>
						</View>
					))}
				</View>

				<View style={styles.bottomSpacing} />
			</ScrollView>

			{/* Bottom Action Button */}
			<View style={styles.bottomBar}>
				<TouchableOpacity style={styles.startButton} onPress={handleStartCooking}>
					<Ionicons name='play-circle' size={24} color={colors.white} />
					<Text style={styles.startButtonText}>조리 시작하기</Text>
				</TouchableOpacity>
			</View>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: colors.background,
	},
	header: {
		position: 'absolute',
		top: 40,
		left: 0,
		right: 0,
		flexDirection: 'row',
		justifyContent: 'space-between',
		paddingHorizontal: 20,
		zIndex: 10,
	},
	backButton: {
		width: 40,
		height: 40,
		borderRadius: 20,
		backgroundColor: 'rgba(0,0,0,0.5)',
		justifyContent: 'center',
		alignItems: 'center',
	},
	favoriteButton: {
		width: 40,
		height: 40,
		borderRadius: 20,
		backgroundColor: 'rgba(0,0,0,0.5)',
		justifyContent: 'center',
		alignItems: 'center',
	},
	heroImage: {
		width: '100%',
		height: 300,
		backgroundColor: colors.lightGray,
	},
	mainInfo: {
		padding: 20,
		backgroundColor: colors.white,
		borderTopLeftRadius: 24,
		borderTopRightRadius: 24,
		marginTop: -24,
	},
	title: {
		fontSize: 28,
		fontWeight: '700',
		color: colors.textPrimary,
		marginBottom: 20,
	},
	metaRow: {
		flexDirection: 'row',
		gap: 12,
	},
	metaCard: {
		flex: 1,
		backgroundColor: colors.background,
		borderRadius: 12,
		padding: 12,
		alignItems: 'center',
		gap: 4,
	},
	metaLabel: {
		fontSize: 11,
		color: colors.textSecondary,
		fontWeight: '500',
		marginTop: 4,
	},
	metaValue: {
		fontSize: 14,
		fontWeight: '700',
		color: colors.textPrimary,
	},
	section: {
		padding: 20,
		backgroundColor: colors.white,
		marginTop: 12,
	},
	sectionTitle: {
		fontSize: 20,
		fontWeight: '700',
		color: colors.textPrimary,
		marginBottom: 16,
	},
	ingredientRow: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingVertical: 10,
		borderBottomWidth: 1,
		borderBottomColor: colors.lightGray,
	},
	ingredientDot: {
		marginRight: 12,
	},
	ingredientText: {
		flex: 1,
		fontSize: 15,
		color: colors.textPrimary,
		fontWeight: '500',
	},
	missingIngredient: {
		color: colors.textSecondary,
		textDecorationLine: 'line-through',
	},
	missingBadge: {
		backgroundColor: colors.error + '20',
		paddingHorizontal: 8,
		paddingVertical: 4,
		borderRadius: 6,
	},
	missingBadgeText: {
		fontSize: 11,
		fontWeight: '700',
		color: colors.error,
	},
	shoppingButton: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: colors.primaryLight,
		marginTop: 16,
		padding: 14,
		borderRadius: 12,
		gap: 8,
	},
	shoppingButtonText: {
		fontSize: 14,
		fontWeight: '700',
		color: colors.primary,
	},
	stepRow: {
		flexDirection: 'row',
		marginBottom: 16,
		alignItems: 'flex-start',
	},
	stepNumber: {
		width: 32,
		height: 32,
		borderRadius: 16,
		backgroundColor: colors.primary,
		justifyContent: 'center',
		alignItems: 'center',
		marginRight: 12,
	},
	stepNumberText: {
		fontSize: 14,
		fontWeight: '700',
		color: colors.white,
	},
	stepText: {
		flex: 1,
		fontSize: 15,
		color: colors.textPrimary,
		lineHeight: 22,
		paddingTop: 5,
	},
	bottomSpacing: {
		height: 100,
	},
	bottomBar: {
		position: 'absolute',
		bottom: 0,
		left: 0,
		right: 0,
		backgroundColor: colors.white,
		paddingHorizontal: 20,
		paddingVertical: 16,
		borderTopWidth: 1,
		borderTopColor: colors.lightGray,
		shadowColor: colors.black,
		shadowOffset: { width: 0, height: -2 },
		shadowOpacity: 0.1,
		shadowRadius: 8,
		elevation: 10,
	},
	startButton: {
		flexDirection: 'row',
		backgroundColor: colors.primary,
		padding: 18,
		borderRadius: 12,
		alignItems: 'center',
		justifyContent: 'center',
		gap: 8,
		shadowColor: colors.primary,
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.3,
		shadowRadius: 8,
		elevation: 5,
	},
	startButtonText: {
		fontSize: 16,
		fontWeight: '700',
		color: colors.white,
	},
});
