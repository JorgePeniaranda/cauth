import React from 'react';
import { ScrollView } from 'react-native-gesture-handler';
import { CatCard } from '../components/cat-card';
import { useInfiniteCats } from '../hooks/useInfiniteCats';
import { StyleSheet, Text } from 'react-native';

export function FeedScreen() {
  const { allCatsList, fetchNextPage, isFetching, isLoading, isError } = useInfiniteCats();

  if (isError) {
    return (
      <Text style={styles.errorText}>Error trayendo gatos 😿</Text>
    );
  }

  if (!allCatsList.length && isLoading) {
    return (
      <Text style={styles.loadingText}>Trayendo gatos... 🐈</Text>
    );
  }

  return (
    <ScrollView onMomentumScrollEnd={() => fetchNextPage()} >
      {allCatsList.map(cat => (
        <CatCard key={cat.id} cat={cat} />
      ))}
      {
        isFetching && <Text style={styles.loadingText}>Trayendo mas gatos... 🐈</Text>
      }
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  loadingText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'gray',
    textAlign: 'center',
    paddingBottom: 20,
  },
  errorText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'red',
    textAlign: 'center',
    paddingBottom: 20,
  },
});
