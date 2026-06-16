import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";
import { Button, TextInput } from "react-native-paper";
import MovieService from "../service/movieService";

export default function SingleMovie() {
    const movieService = new MovieService();

    const [movieName, setMovieName] = useState<string>("");
    const [movieData, setMovieData] = useState<any>(null);

    const router = useRouter();

    const handleSearchMovie = async () => {
        if (!movieName.trim()) return;

        try {
            const data = await movieService.getSingleMovie(movieName);
            setMovieData(data);

        } catch (error) {
            console.error("Error searching for movie:", error);
        }
    };

    const handleGoNext = () => {
        router.push("/movie/AllMovie");
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Buscar Filme Unico</Text>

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
            <View style={styles.buttonContainer}>


                <Button
                    mode="outlined"
                    onPress={handleGoNext}
                    style={styles.buttonHalf}
                    contentStyle={styles.buttonContent}
                    icon="format-list-bulleted"
                >
                    Todos
                </Button>
            </View>

            {movieData && (
                <View style={styles.card}>
                    {movieData.Poster && movieData.Poster !== "N/A" && (
                        <Image source={{ uri: movieData.Poster }} style={styles.poster} />
                    )}

                    <Text style={styles.movieTitle}>{movieData.Title}</Text>

                    <View style={styles.infoBox}>
                        <Text style={styles.info}>Ano: {movieData.Year}</Text>
                        <Text style={styles.info}>Gênero: {movieData.Genre}</Text>
                        <Text style={styles.info}>Diretor: {movieData.Director}</Text>
                        <Text style={styles.info}>Nota IMDb: {movieData.imdbRating}</Text>
                    </View>

                    <Text style={styles.plot}>{movieData.Plot}</Text>
                </View>
            )}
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
        padding: 18,
        alignItems: "center",
    },

    poster: {
        width: 210,
        height: 310,
        borderRadius: 12,
        marginBottom: 16,
        resizeMode: "cover",
    },

    movieTitle: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#fff",
        textAlign: "center",
        marginBottom: 12,
    },

    infoBox: {
        width: "100%",
        marginBottom: 14,
    },

    info: {
        fontSize: 15,
        color: "#cbd5e1",
        marginBottom: 4,
    },

    plot: {
        fontSize: 15,
        color: "#e2e8f0",
        lineHeight: 22,
        textAlign: "justify",
    },
    buttonContainer: {
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 24,
    },

    buttonHalf: {
        width: "48%",
        borderRadius: 10,
    },
});