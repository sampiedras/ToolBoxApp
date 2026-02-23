import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import CarouselItem from '@components/molecules/CarouselItem';
import { useTheme } from '@hooks/useTheme';

const Carousel = ({ carousel, onItemPress }) => {
  const { theme } = useTheme();

  const handleItemPress = (item) => {
    if (onItemPress) {
      onItemPress(item);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: theme.textPrimary }]}>
        {carousel.title}
      </Text>
      <FlatList
        data={carousel.items}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${carousel.type}-${index}`}
        renderItem={({ item }) => (
          <CarouselItem
            item={item}
            type={carousel.type}
            onPress={() => handleItemPress(item)}
          />
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 32,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  listContent: {
    paddingHorizontal: 20,
  },
});

export default Carousel;
