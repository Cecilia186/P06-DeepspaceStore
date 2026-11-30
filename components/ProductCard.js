
import { StyleSheet, Text, View } from 'react-native';

export default function ProductCard({ item }) {
  return (
    <View style={styles.productCard}>
      <View style={styles.productImage}>
        <Text style={styles.emoji}>{item.image}</Text>

        <Text style={styles.categoryBadge}>
          {item.category}
        </Text>
      </View>

      <Text style={styles.productName} numberOfLines={2}>
        {item.name}
      </Text>

      <Text style={styles.rating}>
        ★ {item.rating}
      </Text>

      <Text style={styles.price}>
        Rp {item.price.toLocaleString('id-ID')}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  productCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 10,
    margin: 6,
    borderWidth: 1,
    borderColor: '#F0E7F4',
  },

  productImage: {
    backgroundColor: '#F1E8F6',
    height: 135,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    position: 'relative',
  },

  emoji: {
    fontSize: 55,
  },

  categoryBadge: {
    position: 'absolute',
    bottom: 7,
    left: 7,
    backgroundColor: '#FFFFFF',
    color: '#8B72A0',
    fontSize: 9,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 10,
    overflow: 'hidden',
  },

  productName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#5C456D',
    marginBottom: 5,
  },

  rating: {
    fontSize: 11,
    color: '#C49A53',
    marginBottom: 5,
  },

  price: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#8B68A3',
    marginBottom: 5,
  },
});
