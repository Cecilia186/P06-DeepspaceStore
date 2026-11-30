
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  SectionList,
  TextInput,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';

import ProductCard from './components/ProductCard';

const products = [
  { id: '1', name: 'Zayne Acrylic Stand', category: 'Acrylic', price: 85000, rating: 4.9, image: '❄️' },
  { id: '2', name: 'Sylus Acrylic Stand', category: 'Acrylic', price: 85000, rating: 4.8, image: '🖤' },
  { id: '3', name: 'Rafayel Acrylic Stand', category: 'Acrylic', price: 85000, rating: 4.9, image: '🌊' },
  { id: '4', name: 'Xavier Acrylic Stand', category: 'Acrylic', price: 85000, rating: 5.0, image: '⭐' },
  { id: '5', name: 'Zayne Cute Plushie', category: 'Plushie', price: 120000, rating: 4.9, image: '🧸' },
  { id: '6', name: 'Sylus Cute Plushie', category: 'Plushie', price: 120000, rating: 4.8, image: '🐻' },
  { id: '7', name: 'Rafayel Cute Plushie', category: 'Plushie', price: 120000, rating: 5.0, image: '🐙' },
  { id: '8', name: 'Xavier Cute Plushie', category: 'Plushie', price: 120000, rating: 4.9, image: '🐰' },
  { id: '9', name: 'Love and Deepspace Photocard Set', category: 'Photocard', price: 45000, rating: 4.8, image: '💌' },
  { id: '10', name: 'Character Keychain', category: 'Keychain', price: 35000, rating: 4.7, image: '🔑' },
  { id: '11', name: 'Love and Deepspace Mini Figure', category: 'Figure', price: 95000, rating: 4.9, image: '🎎' },
  { id: '12', name: 'Deepspace Tote Bag', category: 'Accessories', price: 65000, rating: 4.8, image: '👜' },
];

const categories = [
  'All',
  'Acrylic',
  'Plushie',
  'Photocard',
  'Keychain',
  'Figure',
  'Accessories',
];

const sortOptions = [
  { label: 'Default', value: 'default' },
  { label: 'Cheapest First', value: 'lowToHigh' },
  { label: 'Most Expensive', value: 'highToLow' },
  { label: 'Highest Rating', value: 'rating' },
];

export default function App() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [refreshing, setRefreshing] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [sortOption, setSortOption] = useState('default');

  const filteredProducts = products.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Sorting produk berdasarkan harga dan rating
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === 'lowToHigh') {
      return a.price - b.price;
    }

    if (sortOption === 'highToLow') {
      return b.price - a.price;
    }

    if (sortOption === 'rating') {
      return b.rating - a.rating;
    }

    return 0;
  });

  // Mengelompokkan produk berdasarkan kategori untuk SectionList
  const productSections = categories
    .filter((category) => category !== 'All')
    .map((category) => ({
      title: category,
      data: sortedProducts.filter(
        (item) => item.category === category
      ),
    }))
    .filter((section) => section.data.length > 0);

  const onRefresh = () => {
    setRefreshing(true);

    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const emptyComponent = (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyEmoji}>🛍️</Text>
      <Text style={styles.emptyTitle}>Product not found</Text>
      <Text style={styles.emptyText}>
        Try searching for another product.
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <Text style={styles.storeName}>Deepspace Store</Text>
        <Text style={styles.subtitle}>
          Your little corner of the universe
        </Text>
      </View>

      <Text style={styles.welcome}>Welcome, Hunter!</Text>

      <Text style={styles.description}>
        Find your favorite Love and Deepspace merchandise here.
      </Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Search products..."
        placeholderTextColor="#B7A5C2"
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.categoryTitle}>Categories</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
        contentContainerStyle={styles.categoryScrollContent}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              selectedCategory === category &&
                styles.activeCategory,
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category &&
                  styles.activeCategoryText,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.categoryTitle}>Sort By</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.sortScroll}
        contentContainerStyle={styles.sortScrollContent}
      >
        {sortOptions.map((option) => (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.sortButton,
              sortOption === option.value &&
                styles.activeSortButton,
            ]}
            onPress={() => setSortOption(option.value)}
          >
            <Text
              style={[
                styles.sortText,
                sortOption === option.value &&
                  styles.activeSortText,
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.productHeader}>
        <View>
          <Text style={styles.productTitle}>Our Products</Text>
          <Text style={styles.productCount}>
            {sortedProducts.length} items
          </Text>
        </View>

        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              viewMode === 'grid' && styles.activeToggle,
            ]}
            onPress={() => setViewMode('grid')}
          >
            <Text
              style={[
                styles.toggleText,
                viewMode === 'grid' && styles.activeToggleText,
              ]}
            >
              Grid
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.toggleButton,
              viewMode === 'list' && styles.activeToggle,
            ]}
            onPress={() => setViewMode('list')}
          >
            <Text
              style={[
                styles.toggleText,
                viewMode === 'list' && styles.activeToggleText,
              ]}
            >
              List
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.toggleButton,
              viewMode === 'section' && styles.activeToggle,
            ]}
            onPress={() => setViewMode('section')}
          >
            <Text
              style={[
                styles.toggleText,
                viewMode === 'section' &&
                  styles.activeToggleText,
              ]}
            >
              Sections
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {viewMode === 'section' ? (
        <SectionList
          sections={productSections}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ProductCard item={item} />
          )}
          renderSectionHeader={({ section }) => (
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                {section.title}
              </Text>
              <Text style={styles.sectionCount}>
                {section.data.length} products
              </Text>
            </View>
          )}
          contentContainerStyle={styles.productList}
          showsVerticalScrollIndicator={false}
          stickySectionHeadersEnabled={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#8B68A3"
              colors={['#8B68A3']}
            />
          }
          ListEmptyComponent={emptyComponent}
        />
      ) : (
        <FlatList
          key={viewMode}
          data={sortedProducts}
          keyExtractor={(item) => item.id}
          numColumns={viewMode === 'grid' ? 2 : 1}
          renderItem={({ item }) => (
            <ProductCard item={item} />
          )}
          contentContainerStyle={styles.productList}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#8B68A3"
              colors={['#8B68A3']}
            />
          }
          ListEmptyComponent={emptyComponent}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBF8FC',
    paddingTop: 55,
    paddingHorizontal: 16,
  },

  header: {
    backgroundColor: '#EDE2F4',
    padding: 18,
    borderRadius: 20,
    marginBottom: 20,
  },

  storeName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#75558C',
  },

  subtitle: {
    fontSize: 12,
    color: '#9277A4',
    marginTop: 5,
  },

  welcome: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#644B77',
  },

  description: {
    fontSize: 12,
    color: '#9B88A8',
    marginTop: 5,
    marginBottom: 15,
  },

  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8DDED',
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 13,
    marginBottom: 18,
    color: '#6D547D',
  },

  categoryTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#705582',
    marginBottom: 8,
  },

  categoryScroll: {
    height: 48,
    marginBottom: 12,
  },

  categoryScrollContent: {
    alignItems: 'center',
    paddingVertical: 2,
  },

  categoryButton: {
    backgroundColor: '#F0E7F5',
    paddingHorizontal: 15,
    paddingVertical: 8,
    minHeight: 38,
    borderRadius: 20,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  activeCategory: {
    backgroundColor: '#8B68A3',
  },

  categoryText: {
    color: '#8B72A0',
    fontSize: 12,
    fontWeight: '600',
    includeFontPadding: true,
  },

  activeCategoryText: {
    color: '#FFFFFF',
  },

  sortScroll: {
    height: 45,
    marginBottom: 12,
  },

  sortScrollContent: {
    alignItems: 'center',
    paddingVertical: 2,
  },

  sortButton: {
    backgroundColor: '#F0E7F5',
    paddingHorizontal: 13,
    paddingVertical: 8,
    minHeight: 36,
    borderRadius: 15,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  activeSortButton: {
    backgroundColor: '#8B68A3',
  },

  sortText: {
    color: '#8B72A0',
    fontSize: 12,
    fontWeight: '600',
    includeFontPadding: true,
  },

  activeSortText: {
    color: '#FFFFFF',
  },

  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  productTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#644B77',
  },

  productCount: {
    fontSize: 11,
    color: '#A38CB2',
    marginTop: 3,
  },

  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#F0E7F5',
    borderRadius: 10,
    padding: 3,
  },

  toggleButton: {
    paddingHorizontal: 8,
    paddingVertical: 7,
    borderRadius: 8,
  },

  activeToggle: {
    backgroundColor: '#8B68A3',
  },

  toggleText: {
    fontSize: 10,
    color: '#8B72A0',
    fontWeight: '600',
  },

  activeToggleText: {
    color: '#FFFFFF',
  },

  productList: {
    paddingBottom: 25,
  },

  sectionHeader: {
    backgroundColor: '#EDE2F4',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginTop: 12,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#75558C',
  },

  sectionCount: {
    fontSize: 11,
    color: '#9277A4',
  },

  emptyContainer: {
    alignItems: 'center',
    padding: 30,
  },

  emptyEmoji: {
    fontSize: 40,
    marginBottom: 10,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#75558C',
  },

  emptyText: {
    fontSize: 12,
    color: '#A38CB2',
    marginTop: 5,
  },
});
