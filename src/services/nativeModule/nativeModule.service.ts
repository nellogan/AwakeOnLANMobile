import NativeModule from '../../../specs/NativeModule';
import type {
  HostEntry,
  ScanMode,
  WakeOnLanParams,
} from './nativeModule.types';

export const nativeModuleService = {
  isValidMac(input: string): boolean {
    return NativeModule.ValidMac(input);
  },

  isValidIp(input: string): boolean {
    return NativeModule.ValidIp(input);
  },

  sendWakeOnLan({
    macAddress,
    ipAddress,
    port,
    password = '',
  }: WakeOnLanParams): void {
    NativeModule.SendWOL(macAddress, ipAddress, port, password);
  },

  async scanHosts(input: string, mode: ScanMode): Promise<HostEntry[]> {
    const rows = await NativeModule.ScanHosts(input, mode);
    return rows.map(([ip = '', hostname = '']) => [ip, hostname]);
  },
};
