import React, { useState } from 'react';
import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DeviceType } from '@/types/device.ts';
import { useDeviceContext } from '@/contexts/DeviceContext';
import { DeviceFlatList } from '@/components/DeviceFlatList';
import { EditDeviceModal } from '@/components/EditDeviceModal';
import { useBaseStyles } from '@/styles/base';

export const DeviceListScreen = () => {
  const [editingDevice, setEditingDevice] = useState<DeviceType | null>(null);
  const { devices } = useDeviceContext();
  const styles = useBaseStyles();

  return (
    <SafeAreaView style={styles.container}>
      {devices.length === 0 ? (
        <Text style={styles.title}>No devices saved</Text>
      ) : (
        <>
          <DeviceFlatList setEditingDevice={setEditingDevice} />
          <EditDeviceModal
            editingDevice={editingDevice}
            setEditingDevice={setEditingDevice}
          />
        </>
      )}
    </SafeAreaView>
  );
};
