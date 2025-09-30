export const generateRandomFingerprintData = (): Record<
  string,
  string | number
> => {
  const screenWidth = 768 + Math.floor(Math.random() * 400);
  const screenHeight = 1024 + Math.floor(Math.random() * 200);
  const availableWidth = screenWidth - Math.floor(Math.random() * 40);
  const userAgent =
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36';

  return {
    screen_resolution: `${screenWidth},${screenHeight}`,
    available_screen_resolution: `${availableWidth},${screenHeight}`,
    system_version: 'Windows 10',
    brand_model: 'unknown',
    system_lang: 'en-US',
    timezone: 'GMT+07:00',
    timezoneOffset: -420,
    user_agent: userAgent,
    list_plugin:
      'PDF Viewer,Chrome PDF Viewer,Chromium PDF Viewer,Microsoft Edge PDF Viewer,WebKit built-in PDF',
    canvas_code: Math.random().toString(16).substring(2, 10),
    webgl_vendor: 'Google Inc. (NVIDIA)',
    webgl_renderer:
      'ANGLE (NVIDIA, NVIDIA GeForce RTX 4070 Laptop GPU Direct3D11 vs_5_0 ps_5_0, D3D11)',
    audio: +(200 + Math.random() * 100).toFixed(14),
    platform: 'Win32',
    web_timezone: 'Asia/Bangkok',
    device_name: 'Chrome V121.0.0.0 (Windows)',
    fingerprint: Math.random().toString(16).substring(2, 34),
    device_id: '',
    related_device_ids: ''
  };
};

// JSON → base64
export const jsonToBase64 = (obj: Record<string, any>): string => {
  const jsonString = JSON.stringify(obj);
  return Buffer.from(jsonString, 'utf-8').toString('base64');
};

// base64 → JSON
export const base64ToJson = (base64: string): any => {
  const jsonString = Buffer.from(base64, 'base64').toString('utf-8');
  return JSON.parse(jsonString);
};
