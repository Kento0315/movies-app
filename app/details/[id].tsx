import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { tmdb } from '../../src/api/tmdb';

export default function DetailsScreen() {
  const { id } = useLocalSearchParams();
  const [movie, setMovie] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) fetchMovie();
  }, [id]);

  const fetchMovie = async () => {
    try {
      const res = await tmdb.get(`/movie/${String(id)}`);
      setMovie(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <ActivityIndicator size="large" style={{ marginTop: 20 }} />;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>{movie?.title}</Text>
      <Text style={{ marginVertical: 10 }}>{movie?.overview ?? 'No overview available'}</Text>
      <Text>Rating: {movie?.vote_average}</Text>
      <Text>Release Date: {movie?.release_date}</Text>
    </View>
  );
}