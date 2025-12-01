import axios from 'axios';
const API_BASE_URL = 'https://kitsu.io/api/edge';
const kitsuApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Accept': 'application/vnd.api+json',
    'Content-Type': 'application/vnd.api+json',
  },
});
export const getAnimes = () => {
  return kitsuApi.get('/anime', {
    params: {
      'fields[anime]': 'canonicalTitle,posterImage',
      'page[limit]': 20     }
  });
};
export const getMangas = () => {
  
  return kitsuApi.get('/manga', {
    params: {
      'fields[manga]': 'canonicalTitle,posterImage',
      'page[limit]': 20
    }
  });
};