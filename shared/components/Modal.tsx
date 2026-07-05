import React, { memo, ReactNode } from 'react';
import { Modal as RNModal, View, StyleSheet, TouchableWithoutFeedback, KeyboardAvoidingView, Platform } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { Text } from './Text';

export interface ModalProps {
  visible: boolean;
  onClose?: () => void;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  dismissible?: boolean;
}

export const Modal = memo(({ visible, onClose, title, children, footer, dismissible = true }: ModalProps) => {
  const theme = useTheme();

  return (
    <RNModal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={dismissible ? onClose : undefined}
    >
      <TouchableWithoutFeedback onPress={dismissible ? onClose : undefined}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
            <KeyboardAvoidingView 
              behavior={Platform.OS === 'ios' ? 'padding' : undefined}
              style={[styles.contentContainer, { backgroundColor: theme.colors.surface, borderRadius: theme.radius.xl }]}
            >
              {title && (
                <View style={[styles.header, { borderBottomColor: theme.colors.outlineVariant }]}>
                  <Text variant="titleLg">{title}</Text>
                </View>
              )}
              
              <View style={styles.body}>
                {children}
              </View>

              {footer && (
                <View style={styles.footer}>
                  {footer}
                </View>
              )}
            </KeyboardAvoidingView>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </RNModal>
  );
});

Modal.displayName = 'Modal';

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  contentContainer: {
    width: '100%',
    maxHeight: '80%',
    overflow: 'hidden',
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
  },
  body: {
    padding: 20,
  },
  footer: {
    padding: 20,
    paddingTop: 0,
  },
});
