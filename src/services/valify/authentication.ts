import { UserAuthObject, AuthResponse } from '../../types/schemas/valify';

const authenticateUser = async (requestData: UserAuthObject) => {
        const bodyParams = new URLSearchParams({
            username: requestData.username,
            password: requestData.password,
            client_id: requestData.client_id,
            client_secret: requestData.client_secret,
            grant_type: requestData.grant_type,
        });

        const response = await fetch('https://www.valifystage.com/api/o/token/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: bodyParams.toString(),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const jsonResponse: AuthResponse = await response.json();
        return jsonResponse;
};

export default authenticateUser;
