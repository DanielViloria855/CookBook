import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

import COOKING_TIPS from '../data/cookingTipsData';
import styles from '../styles/CookingTipsStyles';

// Tips screen - rotates cooking tips automatically
const CookingTipsScreen = () => {
  const [tips, setTips] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [tipLabel, setTipLabel] = useState('');

  // Load tips and start the auto-rotation timer
  useEffect(() => {
    setTips(COOKING_TIPS);

    // Switch tip every 5 seconds
    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % COOKING_TIPS.length;
        return nextIndex;
      });
    }, 5000);

    // Clean up the interval when the component unmounts
    return () => clearInterval(intervalId);
  }, []);

  // Update the "Tip X of Y" label when the index changes
  useEffect(() => {
    if (tips.length > 0) {
      setTipLabel(`Tip ${currentIndex + 1} de ${tips.length}`);
    }
  }, [currentIndex, tips]);

  // Skip to next tip manually
  const handleNextTip = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % tips.length);
  };

  // Don't render anything until tips are loaded
  if (tips.length === 0) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={styles.loadingText}>Cargando consejos...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Consejos de Cocina</Text>
      <Text style={styles.subtitle}>
        Trucos para mejorar en la cocina colombiana
      </Text>

      {/* Current tip card */}
      <View style={styles.tipCard}>
        <Text style={styles.tipLabel}>{tipLabel}</Text>
        <Text style={styles.tipText}>{tips[currentIndex]}</Text>
      </View>

      {/* Dot indicators */}
      <View style={styles.dotsRow}>
        {tips.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index === currentIndex && styles.dotActive,
            ]}
          />
        ))}
      </View>

      {/* Manual next button */}
      <TouchableOpacity style={styles.nextButton} onPress={handleNextTip}>
        <Text style={styles.nextButtonText}>Siguiente Consejo</Text>
      </TouchableOpacity>

      <Text style={styles.autoText}>
        Los consejos rotan automaticamente cada 5 segundos
      </Text>
    </SafeAreaView>
  );
};

export default CookingTipsScreen;
