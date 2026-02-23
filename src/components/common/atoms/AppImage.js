import React from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { useTheme } from '@hooks/useTheme';

const BROKEN_IMAGE = require('@components/common/icons/imagen-rota.png');

const PLACEHOLDER_ICON_SIZE = 56;
const PLACEHOLDER_OPACITY = 0.4;

const AppImage = ({
  uri,
  style,
  resizeMode = FastImage.resizeMode.cover,
  knownBroken = false,
  showLoadingOverlay = false,
  onError,
  ...rest
}) => {
  const { theme } = useTheme();
  const [isLoading, setIsLoading] = React.useState(Boolean(uri && !knownBroken));
  const [hasError, setHasError] = React.useState(false);

  const shouldShowPlaceholder = knownBroken || hasError || !uri;

  const handleLoad = React.useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleError = React.useCallback(() => {
    setIsLoading(false);
    setHasError(true);
    onError?.();
  }, [onError]);

  if (shouldShowPlaceholder) {
    return (
      <View
        style={[
          styles.container,
          style,
          { backgroundColor: theme.inputBackground },
        ]}
        {...rest}
      >
        <FastImage
          source={BROKEN_IMAGE}
          style={[styles.placeholderIcon, { opacity: PLACEHOLDER_OPACITY }]}
          resizeMode={FastImage.resizeMode.contain}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, style]} {...rest}>
      <FastImage
        source={{ uri, priority: FastImage.priority.normal }}
        style={StyleSheet.absoluteFill}
        resizeMode={resizeMode}
        onLoadStart={() => showLoadingOverlay && setIsLoading(true)}
        onLoad={handleLoad}
        onError={handleError}
      />
      {showLoadingOverlay && isLoading && (
        <View style={[styles.loadingOverlay, { backgroundColor: theme.skeletonBase }]}>
          <ActivityIndicator size="small" color={theme.primary} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderIcon: {
    width: PLACEHOLDER_ICON_SIZE,
    height: PLACEHOLDER_ICON_SIZE,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AppImage;
