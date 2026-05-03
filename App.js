import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Animated } from 'react-native';
import { Accelerometer, Gyroscope } from 'expo-sensors';

export default function App() {
  const [shakeCount, setShakeCount] = useState(0);
  const [backgroundColor, setBackgroundColor] = useState('#1f2937');
  const [accelerometerData, setAccelerometerData] = useState({ x: 0, y: 0, z: 0 });
  const [gyroscopeData, setGyroscopeData] = useState({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    let lastShakeTimestamp = 0;
    const shakeCooldown = 250;

    // Subscribe to accelerometer updates
    const accelerometerSubscription = Accelerometer.addListener(data => {
      setAccelerometerData(data);

      // TODO: Implement shake detection
      // Hint: Check if any axis value is greater than 1.5
      // If shake detected, increment shakeCount
      // Example: if (Math.abs(data.x) > 1.5 || Math.abs(data.y) > 1.5 || Math.abs(data.z) > 1.5) {
      //   setShakeCount(prev => prev + 1);
      // }
      if (Math.abs(data.x) > 1.5 || Math.abs(data.y) > 1.5 || Math.abs(data.z) > 1.5) {
        const now = Date.now();
        if (now - lastShakeTimestamp > shakeCooldown) {
          setShakeCount(prev => prev + 1);
          lastShakeTimestamp = now;
          console.log('Shake detected!');
          setBackgroundColor('#1f2937');
          setGyroscopeData({ x: 0, y: 0, z: 0 });
        }
      }
    });

    // Subscribe to gyroscope updates
    const gyroscopeSubscription = Gyroscope.addListener(data => {
      setGyroscopeData(data);

      // TODO: Update background color based on tilt
      // Hint: Use gyroscope x and y values to determine color
      // Example color mapping:
      // - x > 0.3: Red tint
      // - x < -0.3: Blue tint
      // - y > 0.3: Yellow tint
      // - y < -0.3: Green tint
      // - Default: Gray
      if (data.x > 0.3) {
        setBackgroundColor('#ef4444');
      } else if (data.x < -0.3) {
        setBackgroundColor('#3b82f6');
      } else if (data.y > 0.3) {
        setBackgroundColor('#f59e0b');
      } else if (data.y < -0.3) {
        setBackgroundColor('#10b981');
      } else {
        setBackgroundColor('#1f2937');
      }
    });

    // Set update intervals
    Accelerometer.setUpdateInterval(100); // 10 times per second
    Gyroscope.setUpdateInterval(100);

    // Cleanup subscriptions
    return () => {
      accelerometerSubscription && accelerometerSubscription.remove();
      gyroscopeSubscription && gyroscopeSubscription.remove();
    };
  }, []);

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={styles.title}>Motion Fun</Text>
      <Text style={styles.subtitle}>Shake or tilt your device!</Text>

      <View style={styles.dataContainer}>
        <Text style={styles.sectionTitle}>Shake Counter</Text>
        <Text style={styles.counterText}>{shakeCount}</Text>
      </View>

      <View style={styles.dataContainer}>
        <Text style={styles.sectionTitle}>Accelerometer</Text>
        <Text style={styles.dataText}>X: {accelerometerData.x.toFixed(2)}</Text>
        <Text style={styles.dataText}>Y: {accelerometerData.y.toFixed(2)}</Text>
        <Text style={styles.dataText}>Z: {accelerometerData.z.toFixed(2)}</Text>
      </View>

      <View style={styles.dataContainer}>
        <Text style={styles.sectionTitle}>Gyroscope</Text>
        <Text style={styles.dataText}>X: {gyroscopeData.x.toFixed(2)}</Text>
        <Text style={styles.dataText}>Y: {gyroscopeData.y.toFixed(2)}</Text>
        <Text style={styles.dataText}>Z: {gyroscopeData.z.toFixed(2)}</Text>
      </View>

      <View style={styles.instructions}>
        <Text style={styles.instructionText}>Shake to increment counter</Text>
        <Text style={styles.instructionText}>Tilt to change background color</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#d1d5db',
    marginBottom: 40,
    textAlign: 'center',
  },
  dataContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    width: '100%',
    maxWidth: 350,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
    textAlign: 'center',
  },
  counterText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#10b981',
    textAlign: 'center',
  },
  dataText: {
    fontSize: 16,
    color: '#e5e7eb',
    marginVertical: 4,
    fontFamily: 'monospace',
  },
  instructions: {
    marginTop: 20,
    padding: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 8,
  },
  instructionText: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
    marginVertical: 4,
  },
});
