import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  NativeModules,
  NativeEventEmitter,
} from 'react-native';

const { MotionModule } = NativeModules;
const motionEmitter = new NativeEventEmitter(MotionModule);

interface MotionData {
  x: number;
  y: number;
  z: number;
}

const MotionScreen = () => {
  const [motion, setMotion] = useState<MotionData>({
    x: 0,
    y: 0,
    z: 0,
  });

  useEffect(() => {
    MotionModule.startListening();

    const subscription = motionEmitter.addListener(
      'onMotionVectorChanged',
      (data: any) => {
        setMotion({
          x: data.x,
          y: data.y,
          z: data.z,
        });
      }
    );

    return () => {
      subscription.remove();
      MotionModule.stopListening();
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Motion Sensor Tracker</Text>
      <Text style={styles.subHeader}>Quaternion (X, Y, Z{MotionModule.w !== null ? ', W' : ''})</Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={[styles.axisBadge, { backgroundColor: '#FFEBEE', color: '#D32F2F' }]}>
            X
          </Text>
          <Text style={styles.value}>{motion.x.toFixed(4)}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={[styles.axisBadge, { backgroundColor: '#E8F5E9', color: '#2E7D32' }]}>
            Y
          </Text>
          <Text style={styles.value}>{motion.y.toFixed(4)}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={[styles.axisBadge, { backgroundColor: '#E3F2FD', color: '#1565C0' }]}>
            Z
          </Text>
          <Text style={styles.value}>{motion.z.toFixed(4)}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F9',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  header: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 2,
    color: '#1E293B',
  },
  subHeader: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
    marginBottom: 28,
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  axisBadge: {
    width: 38,
    height: 38,
    borderRadius: 10,
    textAlign: 'center',
    textAlignVertical: 'center',
    lineHeight: 38,
    fontSize: 18,
    fontWeight: 'bold',
  },
  value: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F172A',
    fontVariant: ['tabular-nums'],
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
  },
  note: {
    marginTop: 24,
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
  },
});

export default MotionScreen;