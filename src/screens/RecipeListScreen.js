import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';

import RecipeCard from '../components/RecipeCard';
import RECIPES from '../data/recipesData';
import styles from '../styles/RecipeListStyles';

// Main screen - shows the list of recipes
const RecipeListScreen = ({ navigation }) => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fake a loading delay so we can show the spinner
  useEffect(() => {
    const timer = setTimeout(() => {
      setRecipes(RECIPES);
      setLoading(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  // Go to detail screen, passing the whole recipe object
  const handleRecipePress = (recipe) => {
    navigation.navigate('RecipeDetail', { recipe });
  };

  // Show a spinner while loading
  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" color="#E85D04" />
        <Text style={styles.loadingText}>Cargando recetas...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Recetas Colombianas</Text>
      <Text style={styles.subtitle}>
        Descubre los mejores platos de nuestra cocina
      </Text>
      <FlatList
        data={recipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <RecipeCard recipe={item} onPress={() => handleRecipePress(item)} />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default RecipeListScreen;
