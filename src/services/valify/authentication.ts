import {
  UserAuthObject,
  AuthResponseSchema,
  UserAuthObjectSchema,
} from "@/types/schemas/valify";
import { valifyInstance } from "@/services/instance";

const authenticateUser = async (requestData: UserAuthObject) => {
  const validatedRequestData = UserAuthObjectSchema.parse(requestData);
  const bodyParams = new URLSearchParams({
    username: validatedRequestData.username,
    password: validatedRequestData.password,
    client_id: validatedRequestData.client_id,
    client_secret: validatedRequestData.client_secret,
    grant_type: validatedRequestData.grant_type,
  });

  const response = await valifyInstance.post("api/o/token/", {
    body: bodyParams.toString(),
  });

  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  return AuthResponseSchema.parse(await response.json());
};

export default authenticateUser;
