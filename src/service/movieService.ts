import AxiosAdapter from "../infra/axiosAdapter";
import IHttpClient from "../infra/IHttpClient";

export default class MovieService {
    private readonly apiUrl: string;
    private readonly apiKey: string;
    private readonly httpClient: IHttpClient;

    constructor() {
        this.apiUrl = process.env.EXPO_PUBLIC_API_URL ?? "";
        this.apiKey = process.env.EXPO_PUBLIC_OMDB_API_KEY ?? "";
        this.httpClient = new AxiosAdapter();
    }


    async getSingleMovie(title: string): Promise<any> {
        try {
            console.log("API URL:", this.apiUrl);
            console.log("API Key:", this.apiKey);
            console.log("Searching for movie:", title);
            const response = await this.httpClient.get(`${this.apiUrl}?apikey=${this.apiKey}&t=${title}`);
            return response;
        } catch (error) {
            console.error("Error em encontrar o filme:", error);
            throw error;
        }
    }

    async getAllMovies(title : string) : Promise<any>{
        try {
            console.log("API URL:", this.apiUrl);
            console.log("API Key:", this.apiKey);
            console.log("Searching for movie:", title);
            const response = await this.httpClient.get(`${this.apiUrl}?apikey=${this.apiKey}&s=${title}`);
            console.log("Response from API:", response);
            return response;
        }catch (error) {
            console.error("Error em encontrar os filmes:", error);
            throw error;
        }
    }

}