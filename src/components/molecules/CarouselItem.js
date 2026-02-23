import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@hooks/useTheme';
import AppImage from '@components/common/atoms/AppImage';
import ModalDetail from '@components/molecules/ModalDetail';

const CarouselItem = ({ item, onPress, type = 'thumb' }) => {
  const { theme } = useTheme();
  const isPoster = type === 'poster';
  const [hasError, setHasError] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const imageStyle = isPoster ? styles.posterImage : styles.thumbImage;

  const handlePlay = () => {
    setModalVisible(false);
    setTimeout(() => onPress(item), 300);
  };

  return (
    <>
      <TouchableOpacity
        style={[
          styles.container,
          isPoster ? styles.posterContainer : styles.thumbContainer,
          { backgroundColor: theme.surface, borderColor: theme.inputBorder },
        ]}
        onPress={() => onPress(item)}
        activeOpacity={0.7}
      >
        <View style={imageStyle}>
          <AppImage
            uri={item.imageUrl}
            style={styles.fill}
            showLoadingOverlay
            onError={() => setHasError(true)}
          />
        </View>

        <View style={styles.titleRow}>
          <Text
            style={[styles.title, { color: theme.textPrimary }]}
            numberOfLines={2}
            ellipsizeMode="tail"
          >
            {item.title}
          </Text>
          <TouchableOpacity
            style={[styles.infoButton, { backgroundColor: theme.inputBackground }]}
            onPress={() => setModalVisible(true)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={[styles.infoIcon, { color: theme.textPrimary }]}>ⓘ</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>

      {modalVisible && (
        <ModalDetail
          visible={modalVisible}
          item={item}
          imageError={hasError}
          onClose={() => setModalVisible(false)}
          onPlay={handlePlay}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    overflow: 'hidden',
    marginRight: 12,
    borderWidth: 1,
  },
  posterContainer: {
    width: 160,
    height: 240,
  },
  thumbContainer: {
    width: 280,
    height: 160,
  },
  posterImage: {
    width: '100%',
    height: '85%',
  },
  thumbImage: {
    width: '100%',
    height: '75%',
  },
  fill: {
    ...StyleSheet.absoluteFillObject,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 6,
    gap: 6,
  },
  title: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  infoButton: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoIcon: {
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 18,
  },
});

export default CarouselItem;
