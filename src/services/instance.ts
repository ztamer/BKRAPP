import ky from "ky";
import { VALIFY_BASE_URL } from "@/config/valifyConfig";

const prefixUrl = `${process.env.API_URL ? process.env.API_URL : ""}/`;

export const instance = ky.extend({
  prefixUrl,
  headers: {
    Accept: "application/json",
  },
});

export const valifyInstance = ky.extend({
  prefixUrl: `${VALIFY_BASE_URL}/`,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/x-www-form-urlencoded",
  },
});
