import { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import { tmdb } from '../../src/api/tmdb';

const SEARCH_TYPES = [
  { label: 'Movie', value: 'movie' },
  { label: 'TV', value: 'tv' },
  { label: 'Multi', value: 'multi' },
];

export default function SearchScreen() {
  const [searchType, setSearchType] = useState('movie');
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await tmdb.get(`/search/${searchType}`, {
        params: { query },
      });
      setResults(res.data.results);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      onPress={() => router.push(`/details/${item.id}`)}
      style={styles.card}
    >
      <Text style={styles.title}>{item.title || item.name}</Text>
      <Text>Rating: {item.vote_average}</Text>
      <Text>Release: {item.release_date}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Picker
        selectedValue={searchType}
        onValueChange={(value) => setSearchType(value)}
        style={styles.picker}
      >
        {SEARCH_TYPES.map((type) => (
          <Picker.Item key={type.value} label={type.label} value={type.value} />
        ))}
      </Picker>

      <TextInput
        placeholder="Enter search term"
        value={query}
        onChangeText={setQuery}
        style={styles.input}
      />

      <TouchableOpacity onPress={handleSearch} style={styles.button}>
        <Text style={styles.buttonText}>Search</Text>
      </TouchableOpacity>

      {!query.trim() ? (
        <Text style={{ marginTop: 20 }}>Please enter a search term.</Text>
      ) : loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={results}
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
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    marginBottom: 10,
    borderRadius: 4,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 4,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  card: {
    padding: 12,
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  title: { fontWeight: 'bold', fontSize: 16 },
});