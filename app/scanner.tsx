// ...existing code...
import { CameraView, useCameraPermissions, CameraType } from 'expo-camera';
import { useState, useRef } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Linking, Alert } from 'react-native';
import { IconSymbol } from '../components/ui/IconSymbol';
import * as Haptics from 'expo-haptics';
import * as Clipboard from 'expo-clipboard';
// ...existing code...

export default function Scanner() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [scannedData, setScannedData] = useState('');
  const [scanBoxSize, setScanBoxSize] = useState(250); // added: adjustable crop size
  const soundRef = useRef<number | null>(null);

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.permissionContainer}>
        <IconSymbol name="camera.viewfinder" size={60} color="#4a5568" />
        <Text style={styles.permissionText}>
          We need your permission to use the camera for scanning QR codes.
        </Text>
        <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.permissionButtonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  function toggleCameraFacing() {
    setFacing((current) => (current === 'back' ? 'front' : 'back'));
  }

  function handleBarCodeScanned({ type, data }: { type: string; data: string }) {
    setScanned(true);
    setScannedData(data);

    // Haptic feedback on successful scan
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (e) {
      // ignore if haptics unavailable
    }
  }

  function isUrl(text: string) {
    try {
      const url = new URL(text);
      return !!url;
    } catch {
      return false;
    }
  }

  async function openScanned() {
    if (!scannedData) return;
    if (isUrl(scannedData)) {
      const supported = await Linking.canOpenURL(scannedData);
      if (supported) {
        Linking.openURL(scannedData);
      } else {
        Alert.alert('Cannot open URL', scannedData);
      }
    } else {
      Alert.alert('Scanned text (not a URL)', scannedData);
    }
  }

  async function copyScanned() {
    if (!scannedData) return;
    await Clipboard.setStringAsync(scannedData);
    Alert.alert('Copied to clipboard');
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing={facing}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ['qr'],
        }}
      >
        <View style={styles.scanOverlay}>
          <View style={[styles.scanBox, { width: scanBoxSize, height: scanBoxSize }]} />
          <Text style={styles.scanText}>Position QR code inside the frame</Text>

          <View style={styles.sizeControls}>
            <TouchableOpacity
              accessibilityLabel="Decrease scan area"
              style={styles.sizeButton}
              onPress={() => setScanBoxSize((s) => Math.max(120, s - 20))}
            >
              <Text style={styles.sizeButtonText}>−</Text>
            </TouchableOpacity>

            <View style={styles.sizeLabel}>
              <Text style={styles.sizeLabelText}>{Math.round(scanBoxSize)} px</Text>
            </View>

            <TouchableOpacity
              accessibilityLabel="Increase scan area"
              style={styles.sizeButton}
              onPress={() => setScanBoxSize((s) => Math.min(400, s + 20))}
            >
              <Text style={styles.sizeButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.cameraButton} onPress={toggleCameraFacing}>
            <IconSymbol name="arrow.triangle.2.circlepath.camera.fill" size={20} color="#fff" />
            <Text style={styles.cameraButtonText}>Flip</Text>
          </TouchableOpacity>
        </View>
      </CameraView>

      {scanned && (
        <View style={styles.scannedResultContainer}>
          <Text style={styles.scannedDataHeader}>Scan Successful!</Text>
          <Text style={styles.scannedDataText} selectable>
            {scannedData}
          </Text>

          <View style={styles.resultActions}>
            <TouchableOpacity style={styles.actionButton} onPress={openScanned}>
              <Text style={styles.actionButtonText}>{isUrl(scannedData) ? 'Open Link' : 'View'}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={copyScanned}>
              <Text style={styles.actionButtonText}>Copy</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.scanAgainButton]}
              onPress={() => {
                setScanned(false);
                setScannedData('');
              }}
            >
              <Text style={[styles.actionButtonText, styles.scanAgainButtonText]}>Scan Again</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}
// ...existing code...
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
    justifyContent: 'center',
    alignItems: 'center',
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8fafc',
  },
  permissionText: {
    textAlign: 'center',
    fontSize: 18,
    color: '#374151',
    marginTop: 20,
    lineHeight: 26,
  },
  permissionButton: {
    marginTop: 30,
    backgroundColor: '#1b8d3b',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  permissionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  camera: {
    width: '100%',
    height: '100%',
  },
  buttonContainer: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 40,
  },
  cameraButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    gap: 8,
  },
  cameraButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  scanOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  scanBox: {
    borderWidth: 2,
    borderColor: '#10b981',
    borderRadius: 16,
    backgroundColor: 'transparent',
  },
  scanText: {
    color: '#fff',
    marginTop: 20,
    fontSize: 16,
    fontWeight: '500',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  sizeControls: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sizeButton: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
  },
  sizeButtonText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },
  sizeLabel: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 6,
  },
  sizeLabelText: {
    color: '#e6fffa',
    fontSize: 14,
  },
  scannedResultContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(27, 94, 32, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  scannedDataHeader: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#d1fae5',
  },
  scannedDataText: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    marginTop: 16,
    fontWeight: '500',
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 8,
  },
  resultActions: {
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
  },
  actionButton: {
    backgroundColor: '#f0fdf4',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 10,
    marginVertical: 6,
    minWidth: 200,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#065f46',
    fontSize: 16,
    fontWeight: '700',
  },
  scanAgainButton: {
    backgroundColor: '#0ea5a1',
  },
  scanAgainButtonText: {
    color: '#fff',
  },
});