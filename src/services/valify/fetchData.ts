import { OCRObject, AuthResponse } from '../../types/schemas/valify';

const fetchOCRScanData = async (requestData: OCRObject, token: string) => {
        const bearerToken = `Bearer ${token}`;
        const response = await fetch('https://www.valifystage.com/api/v1.4/ocr/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': bearerToken,
            },
            body: JSON.stringify(requestData),
        });
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const jsonResponse: AuthResponse = await response.json();
        return jsonResponse;
};

export default fetchOCRScanData;
