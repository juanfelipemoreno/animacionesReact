import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, SafeAreaView, StatusBar, Pressable,
} from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle,
  withTiming, withSpring, Easing,
} from 'react-native-reanimated';
import {
  GestureHandlerRootView, GestureDetector, Gesture,
} from 'react-native-gesture-handler';

function FadedCardAnimation() {
  const opacidad = useSharedValue(0);
  const translateY = useSharedValue(50);

  useEffect(() => {
    opacidad.value = withTiming(1, { duration: 800, easing: Easing.out(Easing.cubic) });
    translateY.value = withTiming(0, { duration: 800, easing: Easing.out(Easing.cubic) });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacidad.value,
    transform: [{ translateY: translateY.value }],
    shadowOpacity: opacidad.value * 0.3,
    elevation: opacidad.value * 6,
  }));

  return (
    <Animated.View style={[styles.card, animatedStyle]}>
      <Text style={styles.cardTitle}>Entrada suave con deslizamiento</Text>
      <Text style={styles.cardDescription}>
        Este componente se anima al renderizarse, combinando opacidad y transformación vertical.
      </Text>
      <Text style={styles.cardNote}>Duración: 800ms</Text>
    </Animated.View>
  );
}

function ScalableButton() {
  const scale = useSharedValue(1);

  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    shadowOpacity: scale.value * 0.4 - 0.2,
    elevation: scale.value * 4,
  }));

  return (
    <View style={styles.buttonContainer}>
      <Pressable
        onPressIn={() => { scale.value = withSpring(0.92, { damping: 12, stiffness: 350 }); }}
        onPressOut={() => { scale.value = withSpring(1, { damping: 10, stiffness: 250 }); }}
      >
        <Animated.View style={[styles.button, buttonStyle]}>
          <Text style={styles.buttonText}>Presionar</Text>
        </Animated.View>
      </Pressable>
    </View>
  );
}

function DraggableBox() {
  const posX = useSharedValue(0);
  const posY = useSharedValue(0);
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);

  const panGesture = Gesture.Pan()
    .onBegin(() => {
      startX.value = posX.value;
      startY.value = posY.value;
    })
    .onUpdate((e) => {
      posX.value = startX.value + e.translationX;
      posY.value = startY.value + e.translationY;
    });

  const boxStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: posX.value }, { translateY: posY.value }],
  }));

  return (
    <View style={styles.dragArea}>
      <Text style={styles.dragLabel}>Arrastra el cuadrado</Text>
      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.draggableBox, boxStyle]}>
          <Text style={styles.boxEmoji}>◆</Text>
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

function LoadingBar() {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = 0;
    const timer = setTimeout(() => {
      progress.value = withTiming(1, { duration: 10000, easing: Easing.out(Easing.quad) });
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
    shadowOpacity: progress.value * 0.5,
    elevation: progress.value * 8,
  }));

  return (
    <View style={styles.loadingContainer}>
      <Text style={styles.loadingLabel}>Barra de carga</Text>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, fillStyle]} />
      </View>
      <Text style={styles.loadingNote}>Duración: 10 segundos</Text>
    </View>
  );
}

export default function AnimationsScreen() {
  const [loadingKey, setLoadingKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingKey(k => k + 1);
    }, 11000);
    return () => clearInterval(interval);
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#f5f5f7" />
        <ScrollView 
          contentContainerStyle={styles.scrollContent} 
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={16}
        >
          <View style={styles.header}>
            <Text style={styles.mainTitle}>Taller de Animaciones</Text>
            <Text style={styles.subtitle}>React Native Reanimated</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Entrada Suave</Text>
            <FadedCardAnimation />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Interacción de Botón</Text>
            <ScalableButton />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Arrastrable</Text>
            <DraggableBox />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Carga Progresiva</Text>
            <LoadingBar key={loadingKey} />
          </View>

          <View style={{ height: 40 }} />
        </ScrollView>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f7',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
  },
  header: {
    marginBottom: 32,
    paddingTop: 12,
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1d1d1f',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    color: '#666666',
    fontWeight: '500',
    letterSpacing: 0.2,
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1d1d1f',
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1d1d1f',
    marginBottom: 10,
  },
  cardDescription: {
    fontSize: 14,
    color: '#555555',
    lineHeight: 20,
    marginBottom: 10,
  },
  cardNote: {
    fontSize: 13,
    color: '#999999',
    fontStyle: 'italic',
  },
  buttonContainer: {
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#0071e3',
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 32,
    shadowColor: '#0071e3',
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  dragArea: {
    height: 200,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderStyle: 'dashed',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
  },
  dragLabel: {
    fontSize: 13,
    color: '#999999',
    position: 'absolute',
    top: 14,
    left: 16,
    fontWeight: '500',
  },
  draggableBox: {
    width: 64,
    height: 64,
    backgroundColor: '#0071e3',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#0071e3',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  boxEmoji: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: '600',
  },
  loadingContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
  },
  loadingLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1d1d1f',
    marginBottom: 12,
  },
  track: {
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 10,
  },
  fill: {
    height: '100%',
    backgroundColor: '#0071e3',
    borderRadius: 3,
    shadowColor: '#0071e3',
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 4,
  },
  loadingNote: {
    fontSize: 13,
    color: '#999999',
    fontStyle: 'italic',
  },
});
