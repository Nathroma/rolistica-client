import { apiClient } from '@/services/http/apiClient';
import { useCallback } from 'react';
import z from 'zod';

export const characterInfoSchema = z.object({
  _id: z.string(),
  name: z.string(),
  level: z.number(),
  gameSystem: z.string(),
  collectionName: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const charactersSchema = z.array(characterInfoSchema);

export type CharacterInfo = z.infer<typeof characterInfoSchema>;

const useCharacterNew = () => {
  const getAll = useCallback(async () => {
    const response = await apiClient.get('/v1/characters');
    return charactersSchema.parse(response.data);
  }, []);

  return { getAll };
};

export default useCharacterNew;
