import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';

export default function PantryScreen({ navigation }) {
	const [ingredients, setIngredients] = useState([
		{ id: 1, name: '계란', quantity: 6, unit: '개', category: '유제품' },
		{ id: 2, name: '양파', quantity: 2, unit: '개', category: '채소' },
		{ id: 3, name: '우유', quantity: 500, unit: 'ml', category: '유제품' },
		{ id: 4, name: '김치', quantity: 1, unit: 'kg', category: '반찬' },
		{ id: 5, name: '밥', quantity: 2, unit: '공기', category: '곡물' },
	]);

	const categories = [...new Set(ingredients.map((item) => item.category))];

	const handleDelete = (id) => {
		Alert.alert('재료 삭제', '이 재료를 판토리에서 삭제하시겠습니까?', [
			{ text: '취소', style: 'cancel' },
			{
				text: '삭제',
				style: 'destructive',
				onPress: () => setIngredients(ingredients.filter((item) => item.id !== id)),
			},
		]);
	};

	const handleFindRecipes = () => {
		navigation.navigate('RecipeList');
	};

	return (
		<SafeAreaView style={styles.container}>
			{/* Header */}
			<View style={styles.header}>
				<TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
					<Ionicons name='arrow-back' size={24} color={colors.textPrimary} />
				</TouchableOpacity>
				<Text style={styles.headerTitle}>내 판토리</Text>
				<TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('AddIngredient')}>
					<Ionicons name='add-circle' size={28} color={colors.primary} />
				</TouchableOpacity>
			</View>

			<ScrollView showsVerticalScrollIndicator={false}>
				{/* Stats Card */}
				<View style={styles.statsCard}>
					<View style={styles.statItem}>
						<Text style={styles.statValue}>{ingredients.length}</Text>
						<Text style={styles.statLabel}>총 재료</Text>
					</View>
					<View style={styles.divider} />
					<View style={styles.statItem}>
						<Text style={styles.statValue}>{categories.length}</Text>
						<Text style={styles.statLabel}>카테고리</Text>
					</View>
				</View>

				{/* Find Recipes Button */}
				<TouchableOpacity style={styles.findButton} onPress={handleFindRecipes}>
					<Ionicons name='search-circle' size={24} color={colors.white} />
					<Text style={styles.findButtonText}>이 재료로 레시피 찾기</Text>
					<Ionicons name='arrow-forward' size={20} color={colors.white} />
				</TouchableOpacity>

				{/* Ingredients by Category */}
				{categories.map((category) => (
					<View key={category} style={styles.categorySection}>
						<View style={styles.categoryHeader}>
							<Text style={styles.categoryTitle}>{category}</Text>
							<View style={styles.categoryBadge}>
								<Text style={styles.categoryCount}>{ingredients.filter((item) => item.category === category).length}</Text>
							</View>
						</View>

						{ingredients
							.filter((item) => item.category === category)
							.map((item) => (
								<View key={item.id} style={styles.ingredientCard}>
									<View style={styles.ingredientIcon}>
										<Ionicons name='nutrition' size={24} color={colors.secondary} />
									</View>

									<View style={styles.ingredientInfo}>
										<Text style={styles.ingredientName}>{item.name}</Text>
										<Text style={styles.ingredientQuantity}>
											{item.quantity} {item.unit}
										</Text>
									</View>

									<View style={styles.ingredientActions}>
										<TouchableOpacity style={styles.actionButton} onPress={() => Alert.alert('준비중', '수정 기능은 곧 추가될 예정입니다')}>
											<Ionicons name='create-outline' size={20} color={colors.textSecondary} />
										</TouchableOpacity>
										<TouchableOpacity style={styles.actionButton} onPress={() => handleDelete(item.id)}>
											<Ionicons name='trash-outline' size={20} color={colors.error} />
										</TouchableOpacity>
									</View>
								</View>
							))}
					</View>
				))}

				{ingredients.length === 0 && (
					<View style={styles.emptyState}>
						<Ionicons name='cube-outline' size={64} color={colors.textLight} />
						<Text style={styles.emptyTitle}>판토리가 비어있어요</Text>
						<Text style={styles.emptySubtitle}>재료를 추가해보세요</Text>
						<TouchableOpacity style={styles.emptyButton} onPress={() => navigation.navigate('AddIngredient')}>
							<Ionicons name='add-circle-outline' size={20} color={colors.white} />
							<Text style={styles.emptyButtonText}>재료 추가하기</Text>
						</TouchableOpacity>
					</View>
				)}

				<View style={styles.bottomSpacing} />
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
	addButton: {
		padding: 4,
	},
	statsCard: {
		flexDirection: 'row',
		backgroundColor: colors.white,
		marginHorizontal: 20,
		marginTop: 20,
		padding: 20,
		borderRadius: 16,
		shadowColor: colors.cardShadow,
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.1,
		shadowRadius: 8,
		elevation: 3,
	},
	statItem: {
		flex: 1,
		alignItems: 'center',
	},
	statValue: {
		fontSize: 32,
		fontWeight: '700',
		color: colors.primary,
		marginBottom: 4,
	},
	statLabel: {
		fontSize: 14,
		color: colors.textSecondary,
		fontWeight: '500',
	},
	divider: {
		width: 1,
		backgroundColor: colors.lightGray,
		marginHorizontal: 20,
	},
	findButton: {
		flexDirection: 'row',
		backgroundColor: colors.primary,
		marginHorizontal: 20,
		marginTop: 16,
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
	findButtonText: {
		fontSize: 16,
		fontWeight: '700',
		color: colors.white,
		flex: 1,
	},
	categorySection: {
		marginTop: 24,
		paddingHorizontal: 20,
	},
	categoryHeader: {
		flexDirection: 'row',
		alignItems: 'center',
		marginBottom: 12,
		gap: 8,
	},
	categoryTitle: {
		fontSize: 18,
		fontWeight: '700',
		color: colors.textPrimary,
	},
	categoryBadge: {
		backgroundColor: colors.primaryLight,
		paddingHorizontal: 10,
		paddingVertical: 4,
		borderRadius: 12,
	},
	categoryCount: {
		fontSize: 12,
		fontWeight: '700',
		color: colors.primary,
	},
	ingredientCard: {
		flexDirection: 'row',
		backgroundColor: colors.white,
		borderRadius: 12,
		padding: 16,
		marginBottom: 8,
		alignItems: 'center',
		shadowColor: colors.cardShadow,
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.1,
		shadowRadius: 4,
		elevation: 2,
	},
	ingredientIcon: {
		width: 48,
		height: 48,
		borderRadius: 24,
		backgroundColor: colors.secondaryLight,
		justifyContent: 'center',
		alignItems: 'center',
		marginRight: 12,
	},
	ingredientInfo: {
		flex: 1,
	},
	ingredientName: {
		fontSize: 16,
		fontWeight: '600',
		color: colors.textPrimary,
		marginBottom: 4,
	},
	ingredientQuantity: {
		fontSize: 14,
		color: colors.textSecondary,
	},
	ingredientActions: {
		flexDirection: 'row',
		gap: 8,
	},
	actionButton: {
		padding: 8,
	},
	emptyState: {
		alignItems: 'center',
		justifyContent: 'center',
		paddingVertical: 60,
	},
	emptyTitle: {
		fontSize: 20,
		fontWeight: '700',
		color: colors.textPrimary,
		marginTop: 16,
	},
	emptySubtitle: {
		fontSize: 14,
		color: colors.textSecondary,
		marginTop: 8,
		marginBottom: 24,
	},
	emptyButton: {
		flexDirection: 'row',
		backgroundColor: colors.primary,
		paddingHorizontal: 24,
		paddingVertical: 14,
		borderRadius: 12,
		alignItems: 'center',
		gap: 8,
	},
	emptyButtonText: {
		fontSize: 15,
		fontWeight: '700',
		color: colors.white,
	},
	bottomSpacing: {
		height: 30,
	},
});
