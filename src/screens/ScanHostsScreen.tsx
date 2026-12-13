import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CustomButton } from '@/components/CustomButton';
import { CustomRadioButton } from '@/components/CustomRadioButton';
import { fonts, useColors, Colors, useBaseStyles } from '@/styles/base';
import { useDeviceFlatListStyles } from '@/styles/flatList';
import { nativeModuleService } from '@/services/nativeModule/nativeModule.service';
import type {
  ScanMode,
  HostEntry,
} from '@/services/nativeModule/nativeModule.types';

interface ScanResult {
  host: string;
  items: HostEntry[];
}

interface RadioButtonStyle {
  radioGroup: {
    flexDirection: 'row';
    justifyContent: 'space-around';
    marginVertical: number;
  };
  radioContainer: {
    flexDirection: 'row';
    alignItems: 'center';
  };
  radioCircle: {
    width: number;
    height: number;
    borderRadius: number;
    borderWidth: number;
    borderColor: string;
    alignItems: 'center';
    justifyContent: 'center';
    marginRight: number;
  };
  radioSelected: {
    backgroundColor: string;
  };
  radioInnerCircle: {
    width: number;
    height: number;
    borderRadius: number;
    backgroundColor: string;
  };
  radioText: {
    fontSize: number;
    color: string;
  };
}

const useDynamicStyles = () => {
  const colors: Colors = useColors();
  const baseStyles = useBaseStyles();
  const flatListStyles = useDeviceFlatListStyles();

  const styles = StyleSheet.create({
    baseContainer: baseStyles.container,
    input: baseStyles.input,
    list: flatListStyles.list,
    itemContainer: flatListStyles.itemContainer,
    textContainer: flatListStyles.textContainer,
    text: flatListStyles.text,
    container: {
      flex: 1,
      padding: 15,
      borderRadius: 8,
      backgroundColor: colors.background,
      width: '100%',
    },
    buttonContainer: {
      paddingTop: 15,
      flexDirection: 'row' as const,
      justifyContent: 'space-evenly' as const,
    },
    buttonText: {
      ...baseStyles.buttonText,
      fontSize: fonts.mediumFontSize,
    },
    scanButton: {
      ...baseStyles.button,
      width: 120,
      backgroundColor: colors.saveOrEditButtonColor,
    },
    clearResultsButtonActive: {
      ...baseStyles.button,
      width: 120,
      backgroundColor: colors.deleteOrCancelButtonColor,
    },
    clearResultsButtonDisabled: {
      ...baseStyles.button,
      width: 120,
      backgroundColor: colors.borderColor,
    },
    inputError: {
      borderColor: 'red',
      borderWidth: 2,
    },
    errorText: {
      color: 'red',
      fontSize: fonts.mediumFontSize,
      fontWeight: 'bold',
      marginBottom: 10,
    },
    spinner: {
      marginTop: 20,
      color: colors.secondary,
    },
    resultsHeader: {
      fontSize: fonts.largeFontSize,
      color: colors.text,
      fontWeight: 'bold',
      marginTop: 20,
      marginBottom: 10,
    },
    noResults: {
      fontSize: fonts.mediumFontSize,
      color: colors.text,
      textAlign: 'center' as const,
      marginTop: 20,
    },
  });

  const radioButtonStyle: RadioButtonStyle = {
    radioGroup: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginVertical: 5,
    },
    radioContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    radioCircle: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: colors.secondary,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    radioSelected: {
      backgroundColor: colors.primary,
    },
    radioInnerCircle: {
      width: 12,
      height: 12,
      borderRadius: 6,
      backgroundColor: colors.text,
    },
    radioText: {
      fontSize: fonts.mediumFontSize,
      color: colors.text,
    },
  };

  return {
    styles,
    placeholderTextColor: colors.placeholderText,
    radioButtonStyle,
  };
};

export const ScanHostsScreen = () => {
  const radioOptions: ScanMode[] = ['Ping', 'TCP Connect'];
  const [selectedOption, setSelectedOption] = useState<ScanMode>(
    radioOptions[0],
  );
  const [inputValue, setInputValue] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { styles, placeholderTextColor, radioButtonStyle } = useDynamicStyles();

  const handleScanButtonPress = async (): Promise<void> => {
    Keyboard.dismiss();
    const trimmedInput = inputValue.trim();
    if (!trimmedInput) {
      setError('Enter a valid IP Address');
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const results: HostEntry[] = await nativeModuleService.scanHosts(
        trimmedInput,
        selectedOption,
      );
      setScanResult({ host: trimmedInput, items: results });
      setInputValue('');
    } catch {
      setError('Invalid IP Address');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearButtonPress = (): void => {
    setScanResult(null);
    setError(null);
  };

  const renderItem = ({ item }: { item: HostEntry }) => (
    <View style={styles.itemContainer}>
      <View style={styles.textContainer}>
        <Text style={styles.text}>IP: {item[0]}</Text>
        <Text style={styles.text}>Hostname: {item[1]}</Text>
      </View>
    </View>
  );

  const isClearButtonActive: boolean =
    Boolean(scanResult?.items?.length) && !isLoading;

  return (
    <SafeAreaView style={styles.baseContainer}>
      <View style={styles.container}>
        <TextInput
          style={[styles.input, error ? styles.inputError : null]}
          value={inputValue}
          onChangeText={setInputValue}
          placeholder="IPv4 Address (e.g. 192.168.1.1/24)"
          placeholderTextColor={placeholderTextColor}
        />
        {error && <Text style={styles.errorText}>{error}</Text>}
        <CustomRadioButton
          options={radioOptions}
          selectedOption={selectedOption}
          setSelectedOption={(value: string) =>
            setSelectedOption(value as ScanMode)
          }
          radioButtonStyle={radioButtonStyle}
        />
        <View style={styles.buttonContainer}>
          <CustomButton
            title="Scan"
            onPress={handleScanButtonPress}
            buttonStyle={styles.scanButton}
            buttonTextStyle={styles.buttonText}
          />
          <CustomButton
            title="Clear Results"
            onPress={handleClearButtonPress}
            buttonStyle={
              isClearButtonActive
                ? styles.clearResultsButtonActive
                : styles.clearResultsButtonDisabled
            }
            buttonTextStyle={styles.buttonText}
            disabled={!isClearButtonActive}
          />
        </View>
        {isLoading && (
          <ActivityIndicator
            size="large"
            color={styles.spinner.color}
            style={styles.spinner}
          />
        )}
        {scanResult && !isLoading && (
          <>
            <Text style={styles.resultsHeader}>
              Results for {scanResult.host}:
            </Text>
            {scanResult.items.length > 0 ? (
              <FlatList
                data={scanResult.items}
                renderItem={renderItem}
                keyExtractor={(_item, index) => index.toString()}
                style={styles.list}
              />
            ) : (
              <Text style={styles.noResults}>No results found.</Text>
            )}
          </>
        )}
      </View>
    </SafeAreaView>
  );
};
