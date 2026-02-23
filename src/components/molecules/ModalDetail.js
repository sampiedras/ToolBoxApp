import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';
import AppImage from '@components/common/atoms/AppImage';

const ModalDetail = ({ visible, item, imageError, onClose, onPlay }) => {
  const { theme } = useTheme();

  if (!item) {
    return null;
  }

  const knownBroken = imageError || !item.imageUrl;

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={[styles.card, { backgroundColor: theme.surface }]}>

          <View style={styles.imageContainer}>
            <AppImage
              uri={item.imageUrl}
              style={styles.image}
              knownBroken={knownBroken}
            />

            <View style={styles.imageOverlay} />

            <SafeAreaView edges={['top']} style={styles.closeArea}>
              <TouchableOpacity
                style={[styles.closeButton, { backgroundColor: 'rgba(0,0,0,0.55)' }]}
                onPress={onClose}
              >
                <Text style={styles.closeText}>✕</Text>
              </TouchableOpacity>
            </SafeAreaView>
          </View>

          <ScrollView
            style={styles.content}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}
          >
            <Text style={[styles.title, { color: theme.textPrimary }]}>
              {item.title}
            </Text>

            {item.description && (
              <Text style={[styles.description, { color: theme.textSecondary }]}>
                {item.description}
              </Text>
            )}

            <TouchableOpacity
              style={[styles.playButton, { backgroundColor: theme.primary }]}
              onPress={onPlay}
              activeOpacity={0.85}
            >
              <Text style={styles.playIcon}>▶</Text>
              <Text style={styles.playText}>
                {item.videoUrl ? 'Reproducir' : 'Video no disponible'}
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    maxHeight: '85%',
  },
  imageContainer: {
    height: 220,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 40 },
    shadowOpacity: 0.6,
    shadowRadius: 30,
  },
  closeArea: {
    position: 'absolute',
    top: 0,
    right: 0,
    padding: 12,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  content: {
    flexShrink: 1,
  },
  contentContainer: {
    padding: 20,
    gap: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
  },
  playButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 8,
    gap: 10,
    marginTop: 4,
  },
  playIcon: {
    color: '#FFF',
    fontSize: 16,
  },
  playText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default ModalDetail;
