import axios from 'axios';

const PIXABAY_API_KEY = '40538003-a69e71f72cedcb2a8af9fb674';
const BASE_URL = 'https://pixabay.com/api/';

export function getImagesByQuery(searchQuery) {
  const requestParams = {
    key: PIXABAY_API_KEY,
    q: searchQuery,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: 'true',
  };

  return axios
    .get(BASE_URL, { params: requestParams })
    .then(apiResponse => apiResponse.data);
}
