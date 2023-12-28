import { MMKV } from 'react-native-mmkv';

class CustomMMKV extends MMKV {
  remove(key: string) {
    this.delete(key);
  }

  // Custom method to set a key-value pair with JSON object
  setJsonObject(key: string, value: object) {
    const jsonString = JSON.stringify(value);
    const buffer = Buffer.from(jsonString, 'utf-8');
    this.set(key, buffer);
  }

  // Custom method to get a key-value pair and parse it as JSON
  getJsonObject(key: string) {
    const buffer = this.getBuffer(key); // Use getRaw instead of get
    if (buffer) {
      const jsonString = buffer.toString();
      return JSON.parse(jsonString);
    }
    return null;
  }
}

export default new CustomMMKV();
