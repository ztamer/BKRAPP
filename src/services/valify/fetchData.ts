import {
  OCRObject,
  OCRRequestSchema,
  OCRResponseSchema,
} from '@/types/schemas/valify';
import { valifyInstance } from '@/services/instance';

const fetchOCRScanData = async (requestData: OCRObject, token: string) => {
  const validatedRequestData = OCRRequestSchema.parse(requestData);
  const bearerToken = `Bearer ${token}`;
  const response = await valifyInstance.post('api/v1.4/ocr/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: bearerToken,
    },
    body: JSON.stringify(validatedRequestData),
  });
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  return OCRResponseSchema.parse(await response.json());
};

export default fetchOCRScanData;
