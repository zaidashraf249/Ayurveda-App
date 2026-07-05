import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Modal, Text, Button } from '../../../../shared/components';
import { useCancelBooking } from '../../application/hooks/useCancelBooking';
import { Booking, Slot } from '../../domain';
import { useTheme } from '../../../../shared/theme/ThemeProvider';

interface CancelBookingModalProps {
  visible: boolean;
  booking: Booking;
  slot: Slot;
  onClose: () => void;
}

export const CancelBookingModal = ({ visible, booking, slot, onClose }: CancelBookingModalProps) => {
  const theme = useTheme();
  const { mutate: cancelBooking, isPending, error } = useCancelBooking();

  const handleConfirm = () => {
    cancelBooking(
      { booking, slot },
      {
        onSuccess: () => {
          onClose();
        },
      }
    );
  };

  return (
    <Modal visible={visible} onClose={onClose} title="Cancel Booking">
      <View style={styles.content}>
        <Text variant="bodyMd">
          Are you sure you want to cancel this booking? This action cannot be undone.
        </Text>
        
        {!!error && (
          <Text variant="labelMd" color={theme.colors.error} style={styles.error}>
            {error.message}
          </Text>
        )}

        <View style={styles.actions}>
          <Button 
            title="Keep Booking" 
            variant="outline" 
            onPress={onClose} 
            style={styles.button} 
            disabled={isPending}
          />
          <View style={styles.spacer} />
          <Button 
            title="Yes, Cancel" 
            onPress={handleConfirm} 
            loading={isPending}
            style={styles.button} 
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingVertical: 8,
  },
  error: {
    marginTop: 12,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 24,
  },
  button: {
    flex: 1,
  },
  spacer: {
    width: 16,
  }
});
