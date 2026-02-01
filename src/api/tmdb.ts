import axios from 'axios';

const API_KEY = '9ef74bfe7642885ff5d9d920d4f092fe';

export const tmdb = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  params: {
    api_key: API_KEY,
    language: 'en-US',
  },
});