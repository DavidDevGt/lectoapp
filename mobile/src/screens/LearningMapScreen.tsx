import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import {
  borderRadius,
  colors,
  fonts,
  layout,
  spacing,
  touchTarget,
  typography,
} from '../theme/colors';
import { ReadingListItem } from '../types/api';
import { useSync } from '../offline/SyncContext';
import { SyncStatusBanner } from '../components/SyncStatusBanner';
import { isAborted } from '../api/errors';
import { ReadingCard } from '../components/ReadingCard';
import { LevelIcon } from '../components/icons/LevelIcon';
import { Margo, shouldShowMargo } from '../components/Margo';
import { ErrorState, EmptyState, LoadingState } from '../components/ui/ScreenState';
import type { RootStackParamList, TabParamList } from '../navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Ruta'>,
  NativeStackScreenProps<RootStackParamList>
>;

const COMPREHENSION_FILTERS = [
  { key: 'ALL', label: 'Todas' },
  { key: 'LITERAL', label: 'Literal' },
  { key: 'INFERENTIAL', label: 'Inferencial' },
  { key: 'CRITICAL', label: 'Crítico' },
] as const;

const PAGE_SIZE = 20;

const iconColor = {
  LITERAL: colors.literalSolid,
  INFERENTIAL: colors.inferentialSolid,
  CRITICAL: colors.criticalSolid,
} as const;

export function LearningMapScreen({ navigation }: Props) {
  const { repository, contentVersion, syncNow } = useSync();
  const [filter, setFilter] = useState<string>('ALL');
  const [readings, setReadings] = useState<ReadingListItem[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState<unknown>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const controllerRef = useRef<AbortController | null>(null);
  // Solo la petición más reciente puede escribir en el estado: tocar filtros rápido
  // ya no deja que una respuesta lenta pise a una posterior.
  const runIdRef = useRef(0);

  const load = useCallback(
    async (targetPage: number, mode: 'load' | 'refresh' | 'more') => {
      controllerRef.current?.abort();
      const controller = new AbortController();
      controllerRef.current = controller;
      const runId = ++runIdRef.current;

      if (mode === 'refresh') setIsRefreshing(true);
      else if (mode === 'more') setIsLoadingMore(true);
      else setIsLoading(true);

      try {
        // Deslizar para actualizar baja contenido nuevo si hay datos; la lista siempre
        // se arma desde lo descargado, así que sin conexión sigue funcionando.
        if (mode === 'refresh') await syncNow();
        const result = await repository.getReadings({
          comprehensionLevel: filter,
          page: targetPage,
          limit: PAGE_SIZE,
        });
        if (runId !== runIdRef.current) return;

        setReadings((prev) => (mode === 'more' ? [...prev, ...result.items] : result.items));
        setPage(result.meta.page);
        setTotalPages(result.meta.totalPages);
        setError(null);
      } catch (caught) {
        if (runId !== runIdRef.current || isAborted(caught) || controller.signal.aborted) return;
        setError(caught);
      } finally {
        if (runId === runIdRef.current) {
          setIsLoading(false);
          setIsRefreshing(false);
          setIsLoadingMore(false);
        }
      }
    },
    [filter, repository, syncNow],
  );

  // `contentVersion` sube cuando una sincronización trae lecturas nuevas.
  useEffect(() => {
    void load(1, 'load');
    return () => controllerRef.current?.abort();
  }, [load, contentVersion]);

  const handleEndReached = useCallback(() => {
    if (isLoading || isLoadingMore || isRefreshing) return;
    if (page >= totalPages) return;
    void load(page + 1, 'more');
  }, [isLoading, isLoadingMore, isRefreshing, page, totalPages, load]);

  const renderItem = useCallback(
    ({ item }: { item: ReadingListItem }) => (
      <ReadingCard
        reading={item}
        onPress={() => navigation.navigate('Reader', { readingId: item.id })}
      />
    ),
    [navigation],
  );

  const activeFilterLabel =
    COMPREHENSION_FILTERS.find((f) => f.key === filter)?.label ?? 'este nivel';
  // Aún no se conoce el grado del estudiante en la sesión: Margo aparece por defecto.
  const showMargo = shouldShowMargo(undefined);

  return (
    <View style={styles.container}>
      {/* Banner y filtros quedan fijos: siempre accesibles y, al no vivir dentro de
          ListHeaderComponent, la fila de filtros ya no se remonta ni pierde su scroll. */}
      <View style={styles.bannerCard}>
        <View style={styles.bannerText}>
          <Text style={styles.bannerTitle} accessibilityRole="header">
            Tu Ruta de Lectura
          </Text>
          <Text style={styles.bannerSubtitle}>
            Elige una lectura y responde cuando quieras.
          </Text>
        </View>
        {showMargo && (
          <View style={styles.margoColumn}>
            <Margo pose="curioso" size={32} />
          </View>
        )}
      </View>

      <SyncStatusBanner />

      <View style={styles.filterContainer}>
        <Text style={styles.filterSectionTitle}>Tipo de comprensión</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersScrollContent}
        >
          {COMPREHENSION_FILTERS.map((item) => {
            const isActive = filter === item.key;
            return (
              <Pressable
                key={item.key}
                accessibilityRole="tab"
                accessibilityState={{ selected: isActive }}
                accessibilityLabel={item.label}
                hitSlop={8}
                style={[styles.filterChip, isActive && styles.filterChipActive]}
                onPress={() => setFilter(item.key)}
              >
                {item.key !== 'ALL' && (
                  <LevelIcon
                    level={item.key}
                    size={20}
                    color={isActive ? colors.textOnBrand : iconColor[item.key]}
                  />
                )}
                <Text style={[styles.filterChipText, isActive && styles.filterChipTextActive]}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {isLoading ? (
        <LoadingState label="Cargando tus lecturas…" />
      ) : error && readings.length === 0 ? (
        <ErrorState error={error} onRetry={() => void load(1, 'load')} />
      ) : (
        <FlatList
          data={readings}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          initialNumToRender={6}
          maxToRenderPerBatch={10}
          windowSize={11}
          removeClippedSubviews
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.4}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={() => void load(1, 'refresh')}
              tintColor={colors.brandPrimary}
              colors={[colors.brandPrimary]}
            />
          }
          ListFooterComponent={
            isLoadingMore ? (
              <ActivityIndicator
                style={styles.footerSpinner}
                color={colors.brandPrimary}
                accessibilityLabel="Cargando más lecturas"
              />
            ) : null
          }
          ListEmptyComponent={
            <EmptyState
              title={
                filter === 'ALL'
                  ? 'Todavía no hay lecturas publicadas'
                  : `Todavía no hay lecturas de nivel ${activeFilterLabel}`
              }
              message={
                filter === 'ALL'
                  ? 'Cuando haya lecturas publicadas aparecerán aquí. Vuelve a intentarlo más tarde.'
                  : 'Prueba con otro tipo de comprensión o vuelve a ver todas las lecturas.'
              }
              action={
                filter === 'ALL'
                  ? { label: 'Actualizar', onPress: () => void load(1, 'load') }
                  : { label: 'Ver todas las lecturas', onPress: () => setFilter('ALL') }
              }
            />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgApp,
  },
  bannerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.bgSurface,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  bannerText: {
    flex: 1,
    gap: spacing.xs,
  },
  margoColumn: {
    alignItems: 'center',
  },
  bannerTitle: {
    ...typography.screenTitle,
    color: colors.brandPrimary,
  },
  bannerSubtitle: {
    ...typography.small,
    color: colors.textSecondary,
  },
  filterContainer: {
    paddingVertical: spacing.md,
    backgroundColor: colors.bgSurface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  filterSectionTitle: {
    ...typography.levelLabel,
    color: colors.textMuted,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  filtersScrollContent: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: touchTarget.min,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.full,
    backgroundColor: colors.bgSunken,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    gap: spacing.xs + 2,
  },
  filterChipActive: {
    backgroundColor: colors.brandPrimary,
    borderColor: colors.brandHover,
  },
  filterChipText: {
    ...typography.small,
    fontFamily: fonts.textBold,
    color: colors.textSecondary,
  },
  filterChipTextActive: {
    color: colors.textOnBrand,
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: spacing.xxxl,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    maxWidth: layout.maxReadingWidth,
    width: '100%',
    alignSelf: 'center',
  },
  footerSpinner: {
    paddingVertical: spacing.xl,
  },
});
