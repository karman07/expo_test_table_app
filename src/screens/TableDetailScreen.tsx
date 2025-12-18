import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Animated,
} from 'react-native';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import * as Speech from 'expo-speech';
import { useTheme } from '../context/ThemeContext';
import {
  COLORS,
  SPACING,
  BORDER_RADIUS,
  FONT_SIZES,
  FONT_WEIGHTS,
  SHADOWS,
  TABLE_CONFIG,
} from '../constants/theme';
import { RootStackParamList } from '../navigation/types';

type TableDetailRouteProp = RouteProp<RootStackParamList, 'TableDetail'>;

const TableDetailScreen: React.FC = () => {
  const route = useRoute<TableDetailRouteProp>();
  const navigation = useNavigation();
  const { theme, colors } = useTheme();
  const { tableNumber } = route.params;

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const scaleAnims = Array.from({ length: TABLE_CONFIG.tableRange }, () => new Animated.Value(1));

  const tableData = Array.from(
    { length: TABLE_CONFIG.tableRange },
    (_, i) => ({
      multiplier: i + 1,
      result: tableNumber * (i + 1),
    })
  );

  const speakTable = async () => {
    if (isSpeaking) {
      Speech.stop();
      setIsSpeaking(false);
      setCurrentIndex(-1);
      return;
    }

    setIsSpeaking(true);

    for (let i = 0; i < tableData.length; i++) {
      const item = tableData[i];
      setCurrentIndex(i);

      // Animate current item
      Animated.sequence([
        Animated.timing(scaleAnims[i], {
          toValue: 1.1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnims[i], {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();

      const text = `${tableNumber} times ${item.multiplier} equals ${item.result}`;
      
      await new Promise<void>((resolve) => {
        Speech.speak(text, {
          onDone: () => resolve(),
          onStopped: () => resolve(),
          language: 'en-US',
          pitch: 1.0,
          rate: 0.8,
        });
      });

      // Small pause between items
      await new Promise((resolve) => setTimeout(resolve, 500));
    }

    setIsSpeaking(false);
    setCurrentIndex(-1);
  };

  const speakSingleItem = (multiplier: number, result: number) => {
    const text = `${tableNumber} times ${multiplier} equals ${result}`;
    Speech.speak(text, {
      language: 'en-US',
      pitch: 1.0,
      rate: 0.8,
    });
  };

  useEffect(() => {
    return () => {
      Speech.stop();
    };
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={theme === 'light' ? 'dark-content' : 'light-content'}
        backgroundColor={colors.background}
      />

      <View style={[styles.header, { backgroundColor: COLORS.primary }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Table of {tableNumber}</Text>
          <Text style={styles.headerSubtitle}>Multiplication Table</Text>
        </View>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.tableContainer}>
          {tableData.map((item, index) => (
            <Animated.View
              key={index}
              style={[
                { transform: [{ scale: scaleAnims[index] }] }
              ]}
            >
              <TouchableOpacity
                style={[
                  styles.tableRow,
                  { backgroundColor: colors.cardBackground },
                  SHADOWS.small,
                  currentIndex === index && styles.activeRow,
                ]}
                onPress={() => speakSingleItem(item.multiplier, item.result)}
                activeOpacity={0.7}
              >
                <View style={styles.rowContent}>
                  <Text style={[styles.equation, { color: colors.text }]}>
                    {tableNumber} × {item.multiplier}
                  </Text>
                  <Text style={[styles.equals, { color: colors.textSecondary }]}>=</Text>
                  <View style={[styles.resultBadge, { backgroundColor: COLORS.primary }]}>
                    <Text style={styles.result}>{item.result}</Text>
                  </View>
                </View>
                <Text style={styles.speakIcon}>🔊</Text>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: colors.cardBackground }, SHADOWS.large]}>
        <TouchableOpacity
          style={[
            styles.speakButton,
            { backgroundColor: isSpeaking ? COLORS.error : COLORS.primary },
          ]}
          onPress={speakTable}
          activeOpacity={0.8}
        >
          <Text style={styles.speakButtonIcon}>{isSpeaking ? '⏹' : '🔊'}</Text>
          <Text style={styles.speakButtonText}>
            {isSpeaking ? 'Stop Reading' : 'Read Table Aloud'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: SPACING.xxl + 20,
    paddingBottom: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: '#ffffff',
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: '#ffffff',
    marginBottom: SPACING.xs,
  },
  headerSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  placeholder: {
    width: 40,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: 100,
  },
  tableContainer: {
    gap: SPACING.md,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.sm,
  },
  activeRow: {
    borderWidth: 2,
    borderColor: COLORS.accent,
  },
  rowContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  equation: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.semibold,
    minWidth: 80,
  },
  equals: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.regular,
    marginHorizontal: SPACING.md,
  },
  resultBadge: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    minWidth: 60,
    alignItems: 'center',
  },
  result: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: '#ffffff',
  },
  speakIcon: {
    fontSize: 20,
    opacity: 0.5,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.lg,
  },
  speakButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    gap: SPACING.md,
  },
  speakButtonIcon: {
    fontSize: 24,
  },
  speakButtonText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: '#ffffff',
  },
});

export default TableDetailScreen;
