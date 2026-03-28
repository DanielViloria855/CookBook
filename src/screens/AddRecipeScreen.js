import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  SafeAreaView,
} from 'react-native';

import styles from '../styles/AddRecipeStyles';

// Form screen to add a new recipe
const AddRecipeScreen = () => {
  const [recipeName, setRecipeName] = useState('');
  const [category, setCategory] = useState('');
  const [prepTime, setPrepTime] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);

  // Check if all fields are filled every time something changes
  useEffect(() => {
    const allFilled =
      recipeName.trim() !== '' &&
      category.trim() !== '' &&
      prepTime.trim() !== '' &&
      difficulty.trim() !== '' &&
      ingredients.trim() !== '';
    setIsFormValid(allFilled);
  }, [recipeName, category, prepTime, difficulty, ingredients]);

  // Show a summary alert with the recipe data
  const handleSave = () => {
    const summary =
      `Nombre: ${recipeName}\n` +
      `Categoria: ${category}\n` +
      `Tiempo: ${prepTime}\n` +
      `Dificultad: ${difficulty}\n` +
      `Ingredientes: ${ingredients}`;

    Alert.alert('Receta Guardada', summary, [{ text: 'Aceptar' }]);
  };

  // Reset all the form fields
  const handleClear = () => {
    setRecipeName('');
    setCategory('');
    setPrepTime('');
    setDifficulty('');
    setIngredients('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={90}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Nueva Receta</Text>
          <Text style={styles.subtitle}>
            Completa los datos para agregar tu receta
          </Text>

          {/* Name field */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Nombre de la receta</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej: Ajiaco Santafereno"
              placeholderTextColor="#BBBBBB"
              value={recipeName}
              onChangeText={setRecipeName}
            />
          </View>

          {/* Category field */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Categoria</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej: Plato Fuerte, Entrada, Sopa"
              placeholderTextColor="#BBBBBB"
              value={category}
              onChangeText={setCategory}
            />
          </View>

          {/* Prep time field */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Tiempo de preparacion (minutos)</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej: 45"
              placeholderTextColor="#BBBBBB"
              value={prepTime}
              onChangeText={setPrepTime}
            />
          </View>

          {/* Difficulty field */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Dificultad</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej: Baja, Media, Alta"
              placeholderTextColor="#BBBBBB"
              value={difficulty}
              onChangeText={setDifficulty}
            />
          </View>

          {/* Main ingredients field */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Ingredientes principales</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Ej: Papa, pollo, mazorca, cilantro exótico, etc..."
              placeholderTextColor="#BBBBBB"
              value={ingredients}
              onChangeText={setIngredients}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          {/* Buttons */}
          <TouchableOpacity
            style={[
              styles.saveButton,
              !isFormValid && styles.saveButtonDisabled,
            ]}
            onPress={handleSave}
            disabled={!isFormValid}
          >
            <Text style={styles.saveButtonText}>Guardar Receta</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
            <Text style={styles.clearButtonText}>Limpiar</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AddRecipeScreen;
