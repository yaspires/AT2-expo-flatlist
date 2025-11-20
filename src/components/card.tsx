import React from 'react';
import { View, Text, Image, StyleSheet, Dimensions } from 'react-native';
import { Product } from '../types/product';
import { MaterialIcons } from '@expo/vector-icons';

interface ProductCardProps {
  product: Product;
}

const windowWidth = Dimensions.get('window').width;

export const Card: React.FC<ProductCardProps> = ({ product }) => {
  const { title, price, description, category, image, rating } = product;

  return (
    <View style={styles.card}>
      <Image 
        source={{ uri: image }} 
        style={styles.image} 
        resizeMode="contain" 
      />

      <View style={styles.contentContainer}>
        {/* Título (Max 2 linhas) */}
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>

        {/* Categoria */}
        <Text style={styles.category}>
          {category.toUpperCase()}
        </Text>

        {/* Preço */}
        <Text style={styles.price}>
          R$ {price.toFixed(2)}
        </Text>
        
        {/* AVALIAÇÃO REINSERIDA PARA CUMPRIR O REQUISITO 3 */}
        <View style={styles.ratingContainer}>
          <MaterialIcons name="star" size={14} color="#FFD700" />
          <Text style={styles.ratingText}>
            {rating.rate.toFixed(1)} ({rating.count})
          </Text>
        </View>
        
        {/* Descrição (Max 2 linhas) */}
        <Text style={styles.description} numberOfLines={2}>
          {description}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF', 
    borderRadius: 8,
    marginVertical: 8,
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 12,
    borderColor: '#E0E0E0',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  image: {
    width: windowWidth * 0.25,
    height: 100,
    borderRadius: 4,
    marginRight: 12,
    backgroundColor: '#F5F5F5',
  },
  contentContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 4,
  },
  category: {
    fontSize: 10,
    color: '#6A1B9A',
    marginBottom: 4,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#9C27B0',
    marginVertical: 4,
  },
  ratingContainer: { // Estilo minimalista para a avaliação
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#616161',
  },
  description: {
    fontSize: 12,
    color: '#424242', 
    marginTop: 8,
  },
});