import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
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

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { theme, colors, toggleTheme } = useTheme();

  const tables = Array.from(
    { length: TABLE_CONFIG.maxNumber },
    (_, i) => i + TABLE_CONFIG.minNumber
  );

  const renderTableCard = ({ item }: { item: number }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.cardBackground }, SHADOWS.medium]}
      onPress={() => navigation.navigate('TableDetail', { tableNumber: item })}
      activeOpacity={0.7}
    >
      <View style={[styles.cardHeader, { backgroundColor: COLORS.primary }]}>
        <Text style={styles.cardNumber}>{item}</Text>
      </View>
      <Text style={[styles.cardTitle, { color: colors.text }]}>Table of {item}</Text>
      <Text style={[styles.cardSubtitle, { color: colors.textSecondary }]}>
        Tap to learn
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={theme === 'light' ? 'dark-content' : 'light-content'}
        backgroundColor={colors.background}
      />
      
      <View style={[styles.header, { backgroundColor: COLORS.primary }]}>
        <View>
          <Text style={styles.headerTitle}>Table Master</Text>
          <Text style={styles.headerSubtitle}>Choose a table to practice</Text>
        </View>
        <TouchableOpacity
          style={styles.themeButton}
          onPress={toggleTheme}
          activeOpacity={0.7}
        >
          <Text style={styles.themeIcon}>{theme === 'light' ? '🌙' : '☀️'}</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tables}
        renderItem={renderTableCard}
        keyExtractor={(item) => item.toString()}
        numColumns={3}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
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
  headerTitle: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: FONT_WEIGHTS.bold,
    color: '#ffffff',
    marginBottom: SPACING.xs,
  },
  headerSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  themeButton: {
    width: 50,
    height: 50,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  themeIcon: {
    fontSize: 24,
  },
  listContent: {
    padding: SPACING.md,
  },
  card: {
    flex: 1,
    margin: SPACING.xs,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    alignItems: 'center',
    minHeight: 140,
    maxWidth: '31%',
  },
  cardHeader: {
    width: 60,
    height: 60,
    borderRadius: BORDER_RADIUS.round,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  cardNumber: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: FONT_WEIGHTS.bold,
    color: '#ffffff',
  },
  cardTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.semibold,
    marginBottom: SPACING.xs,
    textAlign: 'center',
  },
  cardSubtitle: {
    fontSize: FONT_SIZES.xs,
    textAlign: 'center',
  },
});

export default HomeScreen;
