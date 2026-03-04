import React from 'react';
import { View, Text, Image, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';

const BookingScreen = ({ route, navigation }) => {
  const { artistName, artistImage, selectedSeats, totalPrice } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <Image source={{ uri: artistImage }} style={styles.poster} />

          <View style={styles.content}>
            <Text style={styles.successText}>Success!</Text>
            <Text style={styles.message}>Your concert tickets are reserved!</Text>

            <View style={styles.divider} />

            <View style={styles.detailRow}>
              <Text style={styles.label}>Artist</Text>
              <Text style={styles.value}>{artistName}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.label}>Seats</Text>
              <Text style={styles.value}>{selectedSeats.join(', ')}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.label}>Tickets</Text>
              <Text style={styles.value}>{selectedSeats.length}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Paid</Text>
              <Text style={styles.totalValue}>${totalPrice}</Text>
            </View>

            <TouchableOpacity
              style={styles.homeButton}
              onPress={() => navigation.popToTop()}
            >
              <Text style={styles.homeButtonText}>Back to Home</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f7',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
  },
  poster: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  content: {
    padding: 25,
  },
  successText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#28a745',
    textAlign: 'center',
    marginBottom: 5,
  },
  message: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 15,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    color: '#888',
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  homeButton: {
    backgroundColor: '#333',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  homeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default BookingScreen;
