import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Dimensions } from 'react-native';
import Seat from '../components/Seat';
import BookingSummary from '../components/BookingSummary';

const { width } = Dimensions.get('window');

const ROW_CONFIG = [
  { id: 'A', label: 'VIP', seats: 5, price: 180 },
  { id: 'B', label: 'Premium', seats: 6, price: 140 },
  { id: 'C', label: 'Regular', seats: 7, price: 100 },
  { id: 'D', label: 'Economy', seats: 8, price: 70 },
];

const SeatSelectionScreen = ({ route, navigation }) => {
  const { artist } = route.params;
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);

  useEffect(() => {
    const initialSeats = [];
    ROW_CONFIG.forEach((row) => {
      for (let i = 1; i <= row.seats; i++) {
        initialSeats.push({
          id: `${row.id}${i}`,
          row: row.id,
          price: row.price,
          isBooked: Math.random() < 0.2, // 20% seats are booked
        });
      }
    });
    setSeats(initialSeats);
  }, []);

  const toggleSeat = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(id => id !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const calculateTotal = () => {
    return selectedSeats.reduce((total, id) => {
      const seat = seats.find(s => s.id === id);
      return total + (seat ? seat.price : 0);
    }, 0);
  };

  const renderRow = (rowConfig) => {
    const rowSeats = seats.filter(s => s.row === rowConfig.id);
    // Perspective effect: rows further away are slightly narrower
    const rowWidth = width * (0.6 + (rowConfig.seats / 20));

    return (
      <View key={rowConfig.id} style={[styles.rowContainer, { width: rowWidth }]}>
        <Text style={styles.rowLabel}>{rowConfig.id}</Text>
        <View style={styles.row}>
          {rowSeats.map(seat => (
            <Seat
              key={seat.id}
              seat={seat}
              isSelected={selectedSeats.includes(seat.id)}
              onPress={() => toggleSeat(seat.id)}
            />
          ))}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.stageContainer}>
          <View style={styles.glow} />
          <View style={styles.stage}>
            <Text style={styles.stageText}>🎤 STAGE 🎤</Text>
          </View>
        </View>

        <View style={styles.hallLayout}>
          {ROW_CONFIG.map(renderRow)}
        </View>

        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendBox, { backgroundColor: '#28a745' }]} />
            <Text style={styles.legendText}>Available</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendBox, { backgroundColor: '#007AFF' }]} />
            <Text style={styles.legendText}>Selected</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendBox, { backgroundColor: '#555' }]} />
            <Text style={styles.legendText}>Booked</Text>
          </View>
        </View>
      </ScrollView>

      <BookingSummary
        selectedSeats={selectedSeats}
        totalPrice={calculateTotal()}
        onConfirm={() => navigation.navigate('Booking', {
          artistName: artist.name,
          artistImage: artist.image,
          selectedSeats,
          totalPrice: calculateTotal(),
        })}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
  },
  scrollContent: {
    paddingBottom: 150,
    alignItems: 'center',
  },
  stageContainer: {
    marginTop: 40,
    marginBottom: 60,
    alignItems: 'center',
    width: '100%',
  },
  stage: {
    width: '80%',
    height: 40,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    zIndex: 2,
    borderWidth: 1,
    borderColor: '#444',
  },
  stageText: {
    color: '#fff',
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  glow: {
    position: 'absolute',
    top: -20,
    width: '100%',
    height: 100,
    backgroundColor: 'rgba(0, 122, 255, 0.2)',
    borderRadius: 50,
    transform: [{ scaleX: 1.5 }],
    zIndex: 1,
  },
  hallLayout: {
    width: '100%',
    alignItems: 'center',
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  rowLabel: {
    color: '#888',
    fontSize: 14,
    fontWeight: 'bold',
    marginRight: 15,
    width: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  legend: {
    flexDirection: 'row',
    marginTop: 40,
    backgroundColor: '#222',
    padding: 15,
    borderRadius: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  legendBox: {
    width: 14,
    height: 14,
    borderRadius: 4,
    marginRight: 6,
  },
  legendText: {
    color: '#aaa',
    fontSize: 12,
  },
});

export default SeatSelectionScreen;
