import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, Modal, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const ArtistDetailScreen = ({ route, navigation }) => {
  const { artist } = route.params;
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <TouchableOpacity activeOpacity={0.9} onPress={() => setIsZoomed(true)}>
          <Image source={{ uri: artist.image }} style={styles.image} />
        </TouchableOpacity>

        <View style={styles.detailsContainer}>
          <Text style={styles.name}>{artist.name}</Text>
          <Text style={styles.description}>
            Don't miss the chance to see {artist.name} performing live! A spectacular show with incredible visuals and all the hits.
          </Text>

          <View style={styles.priceInfo}>
            <Text style={styles.priceLabel}>Tickets starting from</Text>
            <Text style={styles.priceValue}>$70</Text>
          </View>

          <TouchableOpacity
            style={styles.bookButton}
            onPress={() => navigation.navigate('SeatSelection', { artist: artist })}
          >
            <Text style={styles.bookButtonText}>Select Seats</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal visible={isZoomed} transparent={true} onRequestClose={() => setIsZoomed(false)}>
        <TouchableOpacity
          style={styles.modalContainer}
          activeOpacity={1}
          onPress={() => setIsZoomed(false)}
        >
          <Image source={{ uri: artist.image }} style={styles.zoomedImage} />
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 450,
    resizeMode: 'cover',
  },
  detailsContainer: {
    padding: 25,
  },
  name: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#1a1a1a',
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 30,
  },
  priceInfo: {
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderRadius: 15,
    marginBottom: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceLabel: {
    fontSize: 14,
    color: '#888',
  },
  priceValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  bookButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  zoomedImage: {
    width: width,
    height: height * 0.7,
    resizeMode: 'contain',
  },
});

export default ArtistDetailScreen;
