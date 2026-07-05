import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { User } from 'lucide-react-native';

interface ConsultationCardProps {
  doctorName: string;
  time: string;
  imageUrl?: string;
  onJoinPress: () => void;
}

export const ConsultationCard: React.FC<ConsultationCardProps> = ({
  doctorName,
  time,
  imageUrl,
  onJoinPress,
}) => {
  const { colors, spacing, typography, radius } = useTheme();
  const [imageError, setImageError] = useState(false);

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderRadius: radius.xl, padding: spacing.md }]}>
      <View style={styles.header}>
        {!!imageUrl && !imageError ? (
          <Image 
            source={{ uri: imageUrl }} 
            style={styles.avatar} 
            onError={() => setImageError(true)}
          />
        ) : (
          <View style={[styles.avatar, { justifyContent: 'center', alignItems: 'center' }]}>
            <User size={32} color={colors.outlineVariant} />
          </View>
        )}
      </View>
      
      <View style={[styles.infoContainer, { marginBottom: spacing.sm }]}>
        <Text style={[{ color: colors.onSurface }, typography.variants.bodyLg]}>{doctorName}</Text>
        <Text style={[{ color: colors.onSurfaceVariant, marginTop: 4 }, typography.variants.labelMd]}>
           {time}
        </Text>
      </View>

      <TouchableOpacity 
        style={[styles.button, { backgroundColor: colors.primary, borderRadius: radius.lg, paddingVertical: spacing.sm }]}
        onPress={onJoinPress}
        activeOpacity={0.8}
      >
        <Text style={[{ color: colors.onPrimary, textAlign: 'center' }, typography.variants.labelMd]}>Join Call</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  header: {
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#e8ece6',
  },
  infoContainer: {
    alignItems: 'center',
  },
  button: {
    width: '100%',
  },
});
