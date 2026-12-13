export type ScanMode = 'Ping' | 'TCP Connect';
export type HostEntry = [string, string];

export interface WakeOnLanParams {
  macAddress: string;
  ipAddress: string;
  port: string;
  password?: string;
}
