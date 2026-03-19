import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import ModelCard from '../components/ModelCard';
import StatsCard from '../components/StatsCard';
import { MODELS } from '../data/models';

export default function HomeScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('all');

  const filteredModels = MODELS.filter(model => {
    if (activeTab === 'all') return true;
    if (activeTab === 'scans') return model.type === 'scan';
    if (activeTab === 'studio') return model.type === 'studio';
    return true;
  });

  const totalSize = MODELS.reduce((acc, model) => {
    const size = parseFloat(model.size);
    return acc + size;
  }, 0);

  const recentCount = MODELS.filter(model => {
    const date = new Date(model.date + ', 2024');
    const now = new Date();
    const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    return diffDays <= 7;
  }).length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Ardya Models</Text>
        <Text style={styles.subtitle}>Your 3D Collection</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search models..."
          placeholderTextColor="#999"
        />
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'all' && styles.activeTab]}
          onPress={() => setActiveTab('all')}
        >
          <Text style={[styles.tabText, activeTab === 'all' && styles.activeTabText]}>
            All Models
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'scans' && styles.activeTab]}
          onPress={() => setActiveTab('scans')}
        >
          <Text style={[styles.tabText, activeTab === 'scans' && styles.activeTabText]}>
            My Scans
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'studio' && styles.activeTab]}
          onPress={() => setActiveTab('studio')}
        >
          <Text style={[styles.tabText, activeTab === 'studio' && styles.activeTabText]}>
            Studio
          </Text>
        </TouchableOpacity>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <StatsCard label="Total Models" value={MODELS.length} />
        <StatsCard label="Recent" value={recentCount} />
        <StatsCard label="Size" value={`${totalSize.toFixed(0)}MB`} />
      </View>

      {/* Model List */}
      <FlatList
        data={filteredModels}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ModelCard
            model={item}
            onPress={() => navigation.navigate('ModelViewer', { model: item })}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    fontWeight: '400',
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  searchInput: {
    backgroundColor: '#f5f5f7',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1a1a1a',
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: '#f5f5f7',
  },
  activeTab: {
    backgroundColor: '#007AFF',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  activeTabText: {
    color: '#fff',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 14,
    marginBottom: 20,
  },
  listContent: {
    paddingBottom: 20,
  },
});

// Made with Bob
