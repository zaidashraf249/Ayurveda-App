import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Image, Text, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTheme } from '../../../../shared/theme/ThemeProvider';
import { Mic, MicOff, Video, VideoOff, PhoneOff, Settings, MoreVertical, MessageSquare } from 'lucide-react-native';
import { useQuery } from '@tanstack/react-query';
import { dummyJsonClient } from '../../../../core/api/client/apiClient';

const { width, height } = Dimensions.get('window');

export const VideoConsultationScreen = () => {
  const { colors, radius, typography } = useTheme();
  const navigation = useNavigation();
  const route = useRoute<any>(); // Assuming we pass appointment details
  
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  // Fetch dynamic avatars
  const { data: userData } = useQuery({
    queryKey: ['video_call_avatars'],
    queryFn: async () => {
      const docRes = await dummyJsonClient.get('/users/10'); // Doctor avatar
      const selfRes = await dummyJsonClient.get('/users/15'); // Self avatar
      return { doctor: docRes.data, self: selfRes.data };
    }
  });

  const doctorImage = userData?.doctor?.image || 'https://i.pravatar.cc/150?img=32';
  const selfImage = userData?.self?.image || 'https://i.pravatar.cc/150?img=47';

  const handleEndCall = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('HomeTab' as any);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: '#1A1A1A' }]}>
      {/* Remote Video (Doctor) */}
      <View style={StyleSheet.absoluteFill}>
        {!isVideoOff ? (
           <Image source={{ uri: doctorImage }} style={styles.remoteVideo} resizeMode="cover" />
        ) : (
           <View style={[styles.remoteVideo, { backgroundColor: '#333', justifyContent: 'center', alignItems: 'center' }]}>
             <Text style={[{ color: '#FFF' }, typography.variants.headlineMd]}>Dr. Anjali Sharma</Text>
             <Text style={[{ color: '#AAA' }, typography.variants.bodyMd]}>Camera Off</Text>
           </View>
        )}
      </View>

      <SafeAreaView style={styles.safeArea}>
        {/* Header Overlay */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image source={{ uri: doctorImage }} style={styles.headerAvatar} />
            <View>
              <Text style={{ color: '#FFF', fontSize: 16, fontWeight: 'bold' }}>Dr. Anjali Sharma</Text>
              <View style={styles.liveTagRow}>
                <View style={styles.greenDot} />
                <Text style={{ color: colors.primary, fontSize: 10, fontWeight: 'bold' }}>Live Consultation</Text>
              </View>
            </View>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.headerBtn}>
              <Settings size={20} color="#FFF" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
              <MoreVertical size={20} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Local Video (Self) */}
        <View style={styles.localVideoContainer}>
           <Image 
             source={{ uri: selfImage }} 
             style={[styles.localVideo, { borderRadius: radius.md }]} 
           />
        </View>

        {/* Bottom Controls */}
        <View style={styles.controlsContainer}>
          <TouchableOpacity 
            style={[styles.controlButton, { backgroundColor: isMuted ? colors.error : 'rgba(255,255,255,0.3)' }]}
            onPress={() => setIsMuted(!isMuted)}
          >
            {isMuted ? <MicOff size={24} color="#FFF" /> : <Mic size={24} color="#FFF" />}
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.controlButton, { backgroundColor: isVideoOff ? colors.error : 'rgba(255,255,255,0.3)' }]}
            onPress={() => setIsVideoOff(!isVideoOff)}
          >
            {isVideoOff ? <VideoOff size={24} color="#FFF" /> : <Video size={24} color="#FFF" />}
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.endCallButton, { backgroundColor: colors.error, borderRadius: radius.full }]}
            onPress={handleEndCall}
          >
            <PhoneOff size={20} color="#FFF" style={{ marginRight: 8 }} />
            <Text style={{ color: '#FFF', fontWeight: 'bold' }}>End Call</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.controlButton, { backgroundColor: 'rgba(255,255,255,0.3)' }]}>
            <MessageSquare size={24} color="#FFF" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  remoteVideo: {
    width: '100%',
    height: '100%',
  },
  safeArea: {
    flex: 1,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FFF',
    marginRight: 12,
  },
  liveTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  greenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#4CAF50',
    marginRight: 4,
  },
  headerRight: {
    flexDirection: 'row',
  },
  headerBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  localVideoContainer: {
    alignSelf: 'flex-end',
    marginTop: 16,
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  localVideo: {
    width: 110,
    height: 160,
    borderWidth: 2,
    borderColor: '#FFF',
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginBottom: 32,
    paddingHorizontal: 16,
  },
  controlButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  endCallButton: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
