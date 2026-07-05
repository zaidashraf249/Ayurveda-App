import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Card, Chip, Divider } from '../../../../shared/components';
import { HealthRecord } from '../../domain/models/HealthRecord';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { lightTheme as theme } from '../../../../shared/theme';

interface HealthRecordCardProps {
  record: HealthRecord;
  onPress: (record: HealthRecord) => void;
}

const getRecordTypeLabel = (type: string) => {
  switch (type) {
    case 'PRESCRIPTION':
      return 'Prescription';
    case 'LAB_REPORT':
      return 'Lab Report';
    case 'CLINICAL_NOTE':
      return 'Clinical Note';
    default:
      return type;
  }
};

const formatDate = (date: Date) => {
  return date.toLocaleString('default', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
};

export const HealthRecordCard: React.FC<HealthRecordCardProps> = ({ record, onPress }) => {
  const theme = useTheme();

  const getRecordTypeColor = (type: string) => {
    switch (type) {
      case 'PRESCRIPTION':
        return theme.colors.primary;
      case 'LAB_REPORT':
        return theme.colors.secondary;
      case 'CLINICAL_NOTE':
        return theme.colors.tertiary;
      default:
        return theme.colors.onSurfaceVariant;
    }
  };
  return (
    <Card style={styles.card}>
      <TouchableOpacity onPress={() => onPress(record)} activeOpacity={0.8}>
        <View style={styles.header}>
          <Text variant="headlineMd" style={styles.title}>{record.title}</Text>
          <Chip label={getRecordTypeLabel(record.type)} selected={false} />
        </View>
        
        <Text variant="bodyMd" style={styles.date}>
          {formatDate(record.date)}
        </Text>
        
        {record.doctorName && (
          <Text variant="bodyMd" style={styles.doctor}>
            By {record.doctorName}
          </Text>
        )}
        
        <Text variant="bodyLg" style={styles.description} numberOfLines={2}>
          {record.description}
        </Text>

        {record.attachments.length > 0 && (
          <>
            <View style={styles.divider}>
              <Divider />
            </View>
            <View style={styles.attachmentContainer}>
              <Text variant="labelSm" style={styles.attachmentText}>
                📎 {record.attachments.length} Attachment{record.attachments.length > 1 ? 's' : ''}
              </Text>
            </View>
          </>
        )}
      </TouchableOpacity>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: theme.spacing.md,
    padding: theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.xs,
  },
  title: {
    flex: 1,
    marginRight: theme.spacing.sm,
  },
  date: {
    color: theme.colors.onSurfaceVariant,
    marginBottom: theme.spacing.xs,
  },
  doctor: {
    color: theme.colors.primary,
    marginBottom: theme.spacing.sm,
    fontWeight: '500',
  },
  description: {
    color: theme.colors.onSurface,
    marginBottom: theme.spacing.sm,
  },
  divider: {
    marginVertical: theme.spacing.sm,
  },
  attachmentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attachmentText: {
    color: theme.colors.tertiary,
    fontWeight: '600',
  }
});
