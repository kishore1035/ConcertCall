import React from 'react';
import { View, FlatList, StyleSheet, SafeAreaView, Text, TouchableOpacity } from 'react-native';
import ArtistCard from '../components/ArtistCard';
import { artists } from '../data/artists';

const HomeScreen = ({ route, navigation }) => {
  const { username } = route.params || { username: 'Guest' };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={styles.welcomeText}>Welcome, {username}</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Profile', { username })}>
            <Text style={styles.profileBtn}>Profile</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.title}>Explore Artists</Text>
      </View>
      <FlatList
        data={artists}
        renderItem={({ item }) => (
          <ArtistCard
            artist={item}
            onPress={() => navigation.navigate('ArtistDetail', { artist: item })}
          />
        )}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
        columnWrapperStyle={styles.row}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  welcomeText: {
    fontSize: 16,
    color: '#666',
  },
  profileBtn: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  list: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  row: {
    justifyContent: 'space-between',
  },
});

export default HomeScreen;
