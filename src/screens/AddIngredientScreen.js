import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { colors } from '../styles/colors';

export default function AddIngredientScreen({ navigation, route }) {
	const [ingredientText, setIngredientText] = useState('');
	const [parsedIngredients, setParsedIngredients] = useState([]);
	const method = route.params?.method || '텍스트 입력';

	const handleTextParse = () => {
		if (!ingredientText.trim()) {
			Alert.alert('알림', '재료를 입력해주세요');
			return;
		}

		// 간단한 파싱 (줄바꿈 또는 쉼표로 구분)
		const lines = ingredientText.split(/[\n,]/).filter((line) => line.trim());
		const parsed = lines.map((line, index) => ({
			id: index,
			name: line.trim(),
			quantity: null,
			unit: null,
		}));

		setParsedIngredients(parsed);
	};

	const handleImagePick = async () => {
		const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

		if (!permissionResult.granted) {
			Alert.alert('권한 필요', '갤러리 접근 권한이 필요합니다');
			return;
		}

		const result = await ImagePicker.launchImageLibraryAsync({
			mediaTypes: ImagePicker.MediaTypeOptions.Images,
			quality: 1,
		});

		if (!result.canceled) {
			Alert.alert('준비중', '이미지 인식 기능은 곧 추가될 예정입니다');
			// TODO: OCR/이미지 인식 API 호출
		}
	};

	const handleCamera = async () => {
		const permissionResult = await ImagePicker.requestCameraPermissionsAsync();

		if (!permissionResult.granted) {
			Alert.alert('권한 필요', '카메라 접근 권한이 필요합니다');
			return;
		}

		const result = await ImagePicker.launchCameraAsync({
			quality: 1,
		});

		if (!result.canceled) {
			Alert.alert('준비중', '이미지 인식 기능은 곧 추가될 예정입니다');
			// TODO: OCR/이미지 인식 API 호출
		}
	};

	const handleBarcodeScanner = () => {
		Alert.alert('준비중', '바코드 스캔 기능은 곧 추가될 예정입니다');
		// TODO: 바코드 스캐너 화면으로 이동
	};

	const removeIngredient = (id) => {
		setParsedIngredients(parsedIngredients.filter((item) => item.id !== id));
	};

	const saveToPantry = () => {
		if (parsedIngredients.length === 0) {
			Alert.alert('알림', '저장할 재료가 없습니다');
			return;
		}

		Alert.alert('저장 완료', `${parsedIngredients.length}개의 재료가 판토리에 저장되었습니다`, [
			{
				text: '레시피 찾기',
				onPress: () => navigation.navigate('RecipeList'),
			},
			{
				text: '확인',
				onPress: () => navigation.goBack(),
			},
		]);
	};

	return (
		<SafeAreaView style={styles.container}>
			<View style={styles.header}>
				<TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
					<Ionicons name='arrow-back' size={24} color={colors.textPrimary} />
				</TouchableOpacity>
				<Text style={styles.headerTitle}>재료 추가</Text>
				<View style={{ width: 24 }} />
			</View>

			<ScrollView showsVerticalScrollIndicator={false}>
				{/* Input Method Selector */}
				<View style={styles.methodContainer}>
					<TouchableOpacity style={[styles.methodButton, method.includes('텍스트') && styles.methodButtonActive]} onPress={() => {}}>
						<Ionicons name='text-outline' size={20} color={method.includes('텍스트') ? colors.white : colors.textSecondary} />
						<Text style={[styles.methodText, method.includes('텍스트') && styles.methodTextActive]}>텍스트</Text>
					</TouchableOpacity>

					<TouchableOpacity style={styles.methodButton} onPress={handleCamera}>
						<Ionicons name='camera-outline' size={20} color={colors.textSecondary} />
						<Text style={styles.methodText}>사진</Text>
					</TouchableOpacity>

					<TouchableOpacity style={styles.methodButton} onPress={handleBarcodeScanner}>
						<Ionicons name='barcode-outline' size={20} color={colors.textSecondary} />
						<Text style={styles.methodText}>바코드</Text>
					</TouchableOpacity>
				</View>

				{/* Text Input */}
				<View style={styles.inputSection}>
					<Text style={styles.label}>재료를 입력하세요</Text>
					<TextInput
						style={styles.textInput}
						placeholder='예: 계란 3개&#10;양파 1개&#10;우유 500ml'
						placeholderTextColor={colors.textLight}
						multiline
						value={ingredientText}
						onChangeText={setIngredientText}
						textAlignVertical='top'
					/>
					<TouchableOpacity style={styles.parseButton} onPress={handleTextParse}>
						<Text style={styles.parseButtonText}>재료 분석하기</Text>
						<Ionicons name='chevron-forward' size={20} color={colors.white} />
					</TouchableOpacity>
				</View>

				{/* Parsed Ingredients */}
				{parsedIngredients.length > 0 && (
					<View style={styles.parsedSection}>
						<Text style={styles.parsedTitle}>인식된 재료 ({parsedIngredients.length})</Text>
						{parsedIngredients.map((item) => (
							<View key={item.id} style={styles.ingredientCard}>
								<View style={styles.ingredientIcon}>
									<Ionicons name='nutrition' size={20} color={colors.secondary} />
								</View>
								<Text style={styles.ingredientName}>{item.name}</Text>
								<TouchableOpacity onPress={() => removeIngredient(item.id)}>
									<Ionicons name='close-circle' size={24} color={colors.error} />
								</TouchableOpacity>
							</View>
						))}

						<TouchableOpacity style={styles.saveButton} onPress={saveToPantry}>
							<Ionicons name='checkmark-circle' size={24} color={colors.white} />
							<Text style={styles.saveButtonText}>판토리에 저장</Text>
						</TouchableOpacity>
					</View>
				)}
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
	methodContainer: {
		flexDirection: 'row',
		paddingHorizontal: 20,
		paddingVertical: 16,
		gap: 12,
	},
	methodButton: {
		flex: 1,
		flexDirection: 'row',
		backgroundColor: colors.white,
		paddingVertical: 12,
		paddingHorizontal: 16,
		borderRadius: 12,
		alignItems: 'center',
		justifyContent: 'center',
		gap: 8,
		borderWidth: 1,
		borderColor: colors.lightGray,
	},
	methodButtonActive: {
		backgroundColor: colors.primary,
		borderColor: colors.primary,
	},
	methodText: {
		fontSize: 14,
		fontWeight: '600',
		color: colors.textSecondary,
	},
	methodTextActive: {
		color: colors.white,
	},
	inputSection: {
		paddingHorizontal: 20,
		marginTop: 8,
	},
	label: {
		fontSize: 16,
		fontWeight: '600',
		color: colors.textPrimary,
		marginBottom: 12,
	},
	textInput: {
		backgroundColor: colors.white,
		borderRadius: 16,
		padding: 16,
		fontSize: 15,
		color: colors.textPrimary,
		minHeight: 200,
		borderWidth: 1,
		borderColor: colors.lightGray,
	},
	parseButton: {
		flexDirection: 'row',
		backgroundColor: colors.secondary,
		marginTop: 16,
		padding: 16,
		borderRadius: 12,
		alignItems: 'center',
		justifyContent: 'center',
		gap: 8,
	},
	parseButtonText: {
		fontSize: 16,
		fontWeight: '700',
		color: colors.white,
	},
	parsedSection: {
		paddingHorizontal: 20,
		marginTop: 24,
	},
	parsedTitle: {
		fontSize: 18,
		fontWeight: '700',
		color: colors.textPrimary,
		marginBottom: 12,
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
		width: 40,
		height: 40,
		borderRadius: 20,
		backgroundColor: colors.secondaryLight,
		justifyContent: 'center',
		alignItems: 'center',
		marginRight: 12,
	},
	ingredientName: {
		flex: 1,
		fontSize: 15,
		fontWeight: '600',
		color: colors.textPrimary,
	},
	saveButton: {
		flexDirection: 'row',
		backgroundColor: colors.primary,
		marginTop: 16,
		marginBottom: 30,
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
	saveButtonText: {
		fontSize: 16,
		fontWeight: '700',
		color: colors.white,
	},
});
