import React, { useRef, useEffect } from 'react';
import { TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';

const Seat = ({ seat, isSelected, onPress }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: isSelected ? 1.2 : 1,
      useNativeDriver: true,
    }).start();
  }, [isSelected]);

  const getSeatColor = () => {
    if (seat.isBooked) return '#555'; // Booked - Gray
    if (isSelected) return '#007AFF'; // Selected - Blue
    return '#28a745'; // Available - Green
  };

  const getSeatSize = () => {
    switch (seat.row) {
      case 'A': return 35;
      case 'B': return 30;
      case 'C': return 25;
      case 'D': return 22;
      default: return 25;
    }
  };

  const size = getSeatSize();

  return (
    <TouchableOpacity
      disabled={seat.isBooked}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Animated.View
        style={[
          styles.seat,
          {
            backgroundColor: getSeatColor(),
            width: size,
            height: size,
            borderRadius: size / 4,
            transform: [{ scale: scaleAnim }],
          },
          isSelected && styles.selectedGlow,
        ]}
      >
        <Text style={[styles.seatText, { fontSize: size / 3 }]}>{seat.id}</Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  seat: {
    margin: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  seatText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  selectedGlow: {
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
});

export default Seat;
