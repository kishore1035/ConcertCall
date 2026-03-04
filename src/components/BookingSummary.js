import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const BookingSummary = ({ selectedSeats, totalPrice, onConfirm }) => {
  if (selectedSeats.length === 0) return null;

  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.seatsText}>
          Seats: <Text style={styles.bold}>{selectedSeats.join(', ')}</Text>
        </Text>
        <Text style={styles.ticketsText}>
          Tickets: <Text style={styles.bold}>{selectedSeats.length}</Text>
        </Text>
      </View>
      <View style={styles.confirmSection}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalPrice}>${totalPrice}</Text>
        <TouchableOpacity style={styles.button} onPress={onConfirm}>
          <Text style={styles.buttonText}>Confirm Booking</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    elevation: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  info: {
    flex: 1,
  },
  seatsText: {
    fontSize: 14,
    color: '#666',
  },
  ticketsText: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  bold: {
    fontWeight: 'bold',
    color: '#333',
  },
  confirmSection: {
    alignItems: 'flex-end',
  },
  totalLabel: {
    fontSize: 12,
    color: '#888',
    textTransform: 'uppercase',
  },
  totalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#FF3B30',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default BookingSummary;
