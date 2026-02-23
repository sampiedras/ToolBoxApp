import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import SVGAccount from '@components/common/svg/SVGAccount';
import { useTheme } from '@hooks/useTheme';

const Input = ({
  label,
  value,
  onChangeText,
  placeholder,
  Icon = SVGAccount,
  containerStyle,
  inputStyle,
  editable = true,
}) => {
  const { theme } = useTheme();

  return (
    <View style={styles.wrapper}>
      {label && (
        <Text style={[styles.label, { color: theme.textPrimary }]}>
          {label}
        </Text>
      )}
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme.inputBackground,
            borderColor: theme.inputBorder,
          },
          containerStyle,
        ]}
      >
        <View style={styles.iconContainer}>
          <Icon width={24} height={24} fill={theme.primary} />
        </View>
        <TextInput
          style={[styles.input, { color: theme.textPrimary }, inputStyle]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.textSecondary}
          editable={editable}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  iconContainer: {
    marginRight: 12,
  },
  input: {
    fontSize: 16,
    fontWeight: '500',
    flex: 1,
    padding: 0,
  },
});

export default Input;
