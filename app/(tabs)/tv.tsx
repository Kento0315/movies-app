import { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import { tmdb } from '../../src/api/tmdb';

const TV_TYPES = [
  { label: 'Airing Today', value: 'airing_today' },
  { label: 'On The Air', value: 'on_the_air' },
  { label: 'Popular', value: 'popular' },
  { label: 'Top Rated', value: 'top_rated' },
];

export default function TvScreen() {
  const [selectedType, setSelectedType] = useState('popular');
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchShows();
  }, [selectedType]);

  const fetchShows = async () => {
    setLoading(true);
    try {
      const res = await tmdb.get(`/tv/${selectedType}`);
      setShows(res.data.results);
    } catch (err) {
      console.error('Error fetching TV shows:', err);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      onPress={() => router.push(`/details/${item.id}`)}
      style={styles.card}
    >
      <Text style={styles.title}>{item.name}</Text>
      <Text>Rating: {item.vote_average}</Text>
      <Text>First Air Date: {item.first_air_date}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Picker
        selectedValue={selectedType}
        onValueChange={(value) => setSelectedType(value)}
        style={styles.picker}
      >
        {TV_TYPES.map((type) => (
          <Picker.Item key={type.value} label={type.label} value={type.value} />
        ))}
      </Picker>

      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={shows}
          keyExtractor={(item) => item.id?.toString() ?? Math.random().toString()}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  picker: { marginBottom: 10 },
  card: {
    padding: 12,
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  title: { fontWeight: 'bold', fontSize: 16 },
});