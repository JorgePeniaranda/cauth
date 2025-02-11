import {CAT_AS_A_SERVICE_KEY} from '@env';
import axios from 'axios';
import {ICatDTO} from '../types/cat';
import {IPagination} from '../types/common';
import {CATS_MOCK} from '../mock/cats';

export async function fetchCats({
  limit = 10,
  page = 1,
}: IPagination): Promise<ICatDTO[]> {
  try {
    const {data} = await axios<ICatDTO[]>(
      `https://api.thecatapi.com/v1/images/search?limit=${limit}&page=${page}`,
      {
        headers: {
          'x-api-key': CAT_AS_A_SERVICE_KEY,
        },
      },
    );

    return data;
  } catch (error) {
    throw new Error('No hay gatos 😿');
  }
}

export async function fetchMOCKCats({}: IPagination): Promise<ICatDTO[]> {
  return await new Promise(resolve => {
    setTimeout(() => {
      const mockWithRandomId = CATS_MOCK.map((cat, index) => ({
        ...cat,
        id: `${Date.now()}-${Math.random()}-${index}`,
      }));

      resolve(mockWithRandomId);
    }, 1000);
  });
}
