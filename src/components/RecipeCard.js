import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

// Card component for each recipe in the list
const RecipeCard = ({ recipe, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <Text style={styles.emoji}>{recipe.emoji}</Text>
      <View style={styles.info}>
        <Text style={styles.name}>{recipe.nombre}</Text>
        <Text style={styles.category}>{recipe.categoria}</Text>
      </View>
      <Text style={styles.arrow}>{'>'}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    // shadow for Android
    elevation: 3,
    // shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  emoji: {
    fontSize: 36,
    marginRight: 14,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: '600',
    color: '#2D2D2D',
  },
  category: {
    fontSize: 13,
    color: '#888888',
    marginTop: 3,
  },
  arrow: {
    fontSize: 20,
    color: '#CCCCCC',
    fontWeight: '300',
  },
});

export default RecipeCard;
