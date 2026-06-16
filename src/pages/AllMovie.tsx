import { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Button, TextInput } from "react-native-paper";
import MovieService from "../service/movieService";

export default function AllMovie() {
  const [movieName, setMovieName] = useState("");
  const [movieData, setMovieData] = useState<any[]>([]);

  const movieService = new MovieService();

  const handleSearchMovie = async () => {
    if (!movieName.trim()) return;

    try {
      const data = await movieService.getAllMovies(movieName);

      setMovieData(data.Search ?? []);
    } catch (error) {
      console.error("Error searching for movies:", error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Buscar Filmes</Text>

      <TextInput
        mode="outlined"
        value={movieName}
        onChangeText={setMovieName}
        onSubmitEditing={handleSearchMovie}
        style={styles.input}
        left={<TextInput.Icon icon="magnify" />}
        right={
          movieName ? (
            <TextInput.Icon icon="close" onPress={() => setMovieName("")} />
          ) : null
        }
      />

      {movieData.map((movie: any) => (
        <View key={movie.imdbID} style={styles.card}>
          {movie.Poster && movie.Poster !== "N/A" && (
            <Image source={{ uri: movie.Poster }} style={styles.poster} />
          )}

          <View style={styles.infoBox}>
            <Text style={styles.movieTitle}>{movie.Title}</Text>
            <Text style={styles.info}>Ano: {movie.Year}</Text>
            <Text style={styles.info}>Tipo: {movie.Type}</Text>
            <Text style={styles.info}>IMDb ID: {movie.imdbID}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    width: "100%",
    padding: 24,
    backgroundColor: "#0f172a",
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 40,
    marginBottom: 24,
  },

  input: {
    width: "100%",
    backgroundColor: "#fff",
    marginBottom: 16,
  },

  button: {
    width: "100%",
    borderRadius: 10,
    marginBottom: 24,
    backgroundColor: "#2563eb",
  },

  buttonContent: {
    paddingVertical: 6,
  },

  card: {
    width: "100%",
    backgroundColor: "#1e293b",
    borderRadius: 18,
    padding: 14,
    marginBottom: 16,
    flexDirection: "row",
    gap: 14,
  },

  poster: {
    width: 90,
    height: 135,
    borderRadius: 10,
    resizeMode: "cover",
  },

  infoBox: {
    flex: 1,
    justifyContent: "center",
  },

  movieTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 8,
  },

  info: {
    fontSize: 14,
    color: "#cbd5e1",
    marginBottom: 4,
  },
});