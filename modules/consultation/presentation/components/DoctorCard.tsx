import React, { memo } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Card, Text, Chip, Button } from '../../../../shared/components';
import { Doctor } from '../../domain';
import { useTheme } from '../../../../shared/theme/ThemeProvider';

interface DoctorCardProps {
  doctor: Doctor;
  onPress: (id: string) => void;
  onBookPress?: (id: string) => void;
}

export const DoctorCard = memo(({ doctor, onPress, onBookPress }: DoctorCardProps) => {
  const theme = useTheme();

  return (
    <Card 
      onPress={() => onPress(doctor.id)}
      style={styles.card}
      accessibilityRole="button"
      accessibilityLabel={`Doctor ${doctor.name}, ${doctor.specialty}`}
    >
      <View style={styles.header}>
        <Image source={{ uri: doctor.imageUrl }} style={styles.image} accessibilityRole="image" />
        <View style={styles.info}>
          <Text variant="headlineMd">{doctor.name}</Text>
          <Text variant="bodyMd" color={theme.colors.onSurfaceVariant}>{doctor.specialty}</Text>
          <View style={styles.stats}>
            <Text variant="labelMd" color={theme.colors.primary}>★ {doctor.rating}</Text>
            <Text variant="labelMd" color={theme.colors.onSurfaceVariant}> ({doctor.reviewCount} reviews)</Text>
          </View>
        </View>
      </View>
      <View style={styles.footer}>
        <Chip label={`${doctor.experienceYears} Years Exp`} />
        {onBookPress && (
          <Button 
            title="Book Slot" 
            size="small" 
            onPress={() => onBookPress(doctor.id)} 
          />
        )}
      </View>
    </Card>
  );
});

DoctorCard.displayName = 'DoctorCard';

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    marginHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 16,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  }
});
