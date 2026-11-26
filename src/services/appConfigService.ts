import { BackendAppSettings } from '../types/taksize';

export const DEFAULT_BACKEND_SETTINGS: BackendAppSettings = {
  brandStoryDurationSeconds: 20,
  smsGatewayHealthy: true,
  brandsSortWindowHours: 24,
};

export async function checkSmsGatewayHealth(currentHealthyFlag: boolean): Promise<{
  healthy: boolean;
  channel: 'sms' | 'bale';
}> {
  // Simulates backend /api/otp/health-check latency
  await new Promise((resolve) => setTimeout(resolve, 250));
  return {
    healthy: currentHealthyFlag,
    channel: currentHealthyFlag ? 'sms' : 'bale',
  };
}
