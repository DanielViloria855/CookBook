import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

import styles from '../styles/RecipeDetailStyles';

// Detail screen - shows all info about a recipe
const RecipeDetailScreen = ({ route, navigation }) => {
  const { recipe } = route.params;
  const [isFavorite, setIsFavorite] = useState(false);

  // Set the header title to the recipe name
  useEffect(() => {
    navigation.setOptions({
      title: recipe.nombre,
    });
  }, [recipe.nombre, navigation]);

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with emoji and main info */}
        <View style={styles.header}>
          <Text style={styles.emoji}>{recipe.emoji}</Text>
          <Text style={styles.recipeName}>{recipe.nombre}</Text>
          <Text style={styles.category}>{recipe.categoria}</Text>
        </View>

        {/* Quick info: time, difficulty and favorite button */}
        <View style={styles.quickInfoRow}>
          <View style={styles.infoBadge}>
            <Text style={styles.infoBadgeLabel}>Tiempo</Text>
            <Text style={styles.infoBadgeValue}>{recipe.tiempoPreparacion}</Text>
          </View>
          <View style={styles.infoBadge}>
            <Text style={styles.infoBadgeLabel}>Dificultad</Text>
            <Text style={styles.infoBadgeValue}>{recipe.dificultad}</Text>
          </View>
          <TouchableOpacity
            style={[
              styles.favButton,
              isFavorite && styles.favButtonActive,
            ]}
            onPress={toggleFavorite}
          >
            <Text
              style={[
                styles.favButtonText,
                isFavorite && styles.favButtonTextActive,
              ]}
            >
              {isFavorite ? 'Favorita' : 'Marcar Favorita'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Ingredients section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ingredientes</Text>
          {recipe.ingredientes.map((ingrediente, index) => (
            <View key={index} style={styles.ingredientRow}>
              <View style={styles.bullet} />
              <Text style={styles.ingredientText}>{ingrediente}</Text>
            </View>
          ))}
        </View>

        {/* Steps section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preparacion</Text>
          {recipe.pasos.map((paso, index) => (
            <View key={index} style={styles.stepRow}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.stepText}>{paso}</Text>
            </View>
          ))}
        </View>

        {/* Back button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Volver a Recetas</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default RecipeDetailScreen;
