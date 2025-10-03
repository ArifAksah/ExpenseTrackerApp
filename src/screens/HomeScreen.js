import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  StatusBar,
} from 'react-native';

const DUMMY_EXPENSES = [
  {id: 'e1', description: 'Sepatu Baru', amount: 89.99},
  {id: 'e2', description: 'Makan Siang', amount: 15.5},
  {id: 'e3', description: 'Langganan Netflix', amount: 9.99},
  {id: 'e4', description: 'Bensin', amount: 40.0},
  {id: 'e5', description: 'Kopi Pagi', amount: 4.5},
];

const ExpenseItem = ({description, amount}) => (
  <View style={styles.itemContainer}>
    <Text style={styles.itemDescription}>{description}</Text>
    <Text style={styles.itemAmount}>Rp{amount.toFixed(2)}</Text>
  </View>
);

const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Pengeluaran Saya</Text>
      </View>
      <View style={styles.summaryContainer}>
        <Text style={styles.summaryText}>Total Minggu Ini</Text>
        <Text style={styles.summaryAmount}>Rp159.98</Text>
      </View>
      <FlatList
        data={DUMMY_EXPENSES}
        renderItem={({item}) => (
          <ExpenseItem description={item.description} amount={item.amount} />
        )}
        keyExtractor={item => item.id}
        style={styles.list}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212', // Dark background
  },
  header: {
    padding: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  summaryContainer: {
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    backgroundColor: '#1E1E1E',
    borderRadius: 10,
    alignItems: 'center',
  },
  summaryText: {
    fontSize: 16,
    color: '#A9A9A9',
  },
  summaryAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 5,
  },
  list: {
    flex: 1,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    marginHorizontal: 20,
    backgroundColor: '#1E1E1E',
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
    borderRadius: 8,
    marginBottom: 10,
  },
  itemDescription: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  itemAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50', // Green for amount
  },
});

export default HomeScreen;
