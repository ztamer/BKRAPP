
import ky from 'ky';
import {
    VALIFY_BASE_URL,
} from '../../config/valifyConfig';
export interface AuthResponse {
    access_token: string;
    expires_in: number;
    token_type: string;
    scope: string;
    refresh_token: string;
}

export type UserAuthObject = {
    username: string;
    password: string;
    client_id: string;
    client_secret: string;
    grant_type: string;
};

export type OCRObject = {
    document_type: 'egy_nid' | 'passport' | 'egy_car_license';
    data: {
        front_img: string;
        back_img: string;
        bundle_key: string;
        lang: 'en' | 'ar';
    }
};

export const instance = ky.extend({
    prefixUrl: VALIFY_BASE_URL,
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded'
    },
});
