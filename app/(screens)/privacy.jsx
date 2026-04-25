// screens/PrivacySettingsScreen.js
import Header from '@/components/Header';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Alert,
  Modal,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';

const PrivacySettingsScreen = () => {
  const router = useRouter();

  const [settings, setSettings] = useState({
    accountPrivacy: 'Only Me',
    dataSharing: false,
    activityStatus: true,
    contentVisibility: {
      profile: 'Friends',
      posts: 'Public',
      lastSeen: 'Only Me'
    }
  });

  const [showAccountPrivacyModal, setShowAccountPrivacyModal] = useState(false);
  const [showContentVisibilityModal, setShowContentVisibilityModal] = useState(false);
  const [selectedVisibilityType, setSelectedVisibilityType] = useState(null);

  const accountPrivacyOptions = ['Public', 'Friends', 'Only Me'];
  const contentOptions = ['Public', 'Friends', 'Only Me'];

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure? This action is permanent and cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            // Add delete account logic here
            Alert.alert('Account Deleted', 'Your account has been scheduled for deletion.');
          }
        }
      ]
    );
  };

  const handleDownloadData = () => {
    Alert.alert(
      'Download Your Data',
      'Your data export will be prepared and sent to your email within 24 hours.',
      [{ text: 'OK' }]
    );
  };

  const renderSettingRow = (icon, label, rightComponent) => (
    <View style={styles.settingRow}>
      <View style={styles.settingLeft}>
        <Ionicons name={icon} size={24} color="#800000" />
        <Text style={styles.settingLabel}>{label}</Text>
      </View>
      {rightComponent}
    </View>
  );

  const renderSectionHeader = (title) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{title}</Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      <StatusBar style="light" backgroundColor="#800000" />

      <View style={styles.headerBackground} />
      <Header leftIcon="arrow-back" rightIcon="settings" onPress={() => router.back()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <Text style={styles.mainTitle}>Privacy & Security</Text>
        <Text style={styles.subtitle}>Control how your data is shared and who can see your activity</Text>

        {/* Account Privacy */}
        {renderSectionHeader('ACCOUNT PRIVACY')}
        {renderSettingRow(
          'person-circle',
          'Account Privacy',
          <TouchableOpacity
            style={styles.optionButton}
            onPress={() => setShowAccountPrivacyModal(true)}
          >
            <Text style={styles.optionButtonText}>{settings.accountPrivacy}</Text>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        )}

        {/* Activity Status */}
        {renderSectionHeader('ACTIVITY STATUS')}
        {renderSettingRow(
          'radio-button-on',
          'Show when online',
          <Switch
            value={settings.activityStatus}
            onValueChange={(value) => setSettings({ ...settings, activityStatus: value })}
            trackColor={{ false: '#767577', true: '#800000' }}
            thumbColor="#fff"
          />
        )}

        {/* Content Visibility */}
        {renderSectionHeader('CONTENT VISIBILITY')}
        <TouchableOpacity
          style={styles.settingRow}
          onPress={() => {
            setSelectedVisibilityType('profile');
            setShowContentVisibilityModal(true);
          }}
        >
          <View style={styles.settingLeft}>
            <Ionicons name="person-outline" size={24} color="#800000" />
            <Text style={styles.settingLabel}>Profile visibility</Text>
          </View>
          <View style={styles.rightChevron}>
            <Text style={styles.valueText}>{settings.contentVisibility.profile}</Text>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.settingRow}
          onPress={() => {
            setSelectedVisibilityType('posts');
            setShowContentVisibilityModal(true);
          }}
        >
          <View style={styles.settingLeft}>
            <Ionicons name="images-outline" size={24} color="#800000" />
            <Text style={styles.settingLabel}>Posts visibility</Text>
          </View>
          <View style={styles.rightChevron}>
            <Text style={styles.valueText}>{settings.contentVisibility.posts}</Text>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.settingRow, styles.lastRow]}
          onPress={() => {
            setSelectedVisibilityType('lastSeen');
            setShowContentVisibilityModal(true);
          }}
        >
          <View style={styles.settingLeft}>
            <Ionicons name="time-outline" size={24} color="#800000" />
            <Text style={styles.settingLabel}>Last seen</Text>
          </View>
          <View style={styles.rightChevron}>
            <Text style={styles.valueText}>{settings.contentVisibility.lastSeen}</Text>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </View>
        </TouchableOpacity>

        {/* Data Sharing */}
        {renderSectionHeader('DATA & SHARING')}
        {renderSettingRow(
          'share-social',
          'Opt-out of analytics & third-party sharing',
          <Switch
            value={settings.dataSharing}
            onValueChange={(value) => setSettings({ ...settings, dataSharing: value })}
            trackColor={{ false: '#767577', true: '#800000' }}
            thumbColor="#fff"
          />
        )}

        {/* Blocked Users */}
        {renderSectionHeader('CONTROLS')}
        <TouchableOpacity style={styles.settingRow}>
          <View style={styles.settingLeft}>
            <Ionicons name="ban-outline" size={24} color="#800000" />
            <Text style={styles.settingLabel}>Blocked Users</Text>
          </View>
          <View style={styles.badgeContainer}>
            <Text style={styles.badgeText}>3</Text>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </View>
        </TouchableOpacity>

        {/* Download Your Data */}
        <TouchableOpacity
          style={styles.settingRow}
          onPress={handleDownloadData}
        >
          <View style={styles.settingLeft}>
            <Ionicons name="download-outline" size={24} color="#800000" />
            <Text style={styles.settingLabel}>Download Your Data</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>

        {/* Delete Account */}
        <View style={styles.deleteSection}>
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={handleDeleteAccount}
          >
            <Ionicons name="trash-outline" size={24} color="#ff4444" />
            <Text style={styles.deleteButtonText}>Delete Account</Text>
          </TouchableOpacity>
          <Text style={styles.deleteNote}>
            This will permanently remove all your data and cannot be undone
          </Text>
        </View>
      </ScrollView>

      {/* Account Privacy Modal */}
      <Modal
        visible={showAccountPrivacyModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowAccountPrivacyModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Account Privacy</Text>
            {accountPrivacyOptions.map((option) => (
              <TouchableOpacity
                key={option}
                style={styles.modalOption}
                onPress={() => {
                  setSettings({ ...settings, accountPrivacy: option });
                  setShowAccountPrivacyModal(false);
                }}
              >
                <Text style={[
                  styles.modalOptionText,
                  settings.accountPrivacy === option && styles.modalOptionSelected
                ]}>
                  {option}
                </Text>
                {settings.accountPrivacy === option && (
                  <Ionicons name="checkmark" size={24} color="#800000" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>

      {/* Content Visibility Modal */}
      <Modal
        visible={showContentVisibilityModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowContentVisibilityModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {selectedVisibilityType === 'profile' && 'Profile Visibility'}
              {selectedVisibilityType === 'posts' && 'Posts Visibility'}
              {selectedVisibilityType === 'lastSeen' && 'Last Seen Visibility'}
            </Text>
            {contentOptions.map((option) => (
              <TouchableOpacity
                key={option}
                style={styles.modalOption}
                onPress={() => {
                  setSettings({
                    ...settings,
                    contentVisibility: {
                      ...settings.contentVisibility,
                      [selectedVisibilityType]: option
                    }
                  });
                  setShowContentVisibilityModal(false);
                }}
              >
                <Text style={[
                  styles.modalOptionText,
                  settings.contentVisibility[selectedVisibilityType] === option && styles.modalOptionSelected
                ]}>
                  {option}
                </Text>
                {settings.contentVisibility[selectedVisibilityType] === option && (
                  <Ionicons name="checkmark" size={24} color="#800000" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = {
  headerBackground: {
    position: 'absolute',
    height: 300,
    width: '100%',
    backgroundColor: '#800000',
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 80,
  },
  mainTitle: {
    fontSize: 32,
    fontFamily: 'Poppins-Bold',
    color: '#fff',
    marginTop: 20,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#fff',
    opacity: 0.9,
    marginBottom: 30,
  },
  sectionHeader: {
    marginTop: 24,
    marginBottom: 12,
  },
  sectionHeaderText: {
    fontSize: 13,
    fontFamily: 'Poppins-SemiBold',
    color: '#800000',
    letterSpacing: 1,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingLabel: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#333',
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  optionButtonText: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#666',
  },
  rightChevron: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  valueText: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#666',
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badgeText: {
    backgroundColor: '#800000',
    color: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    fontSize: 12,
    fontFamily: 'Poppins-Bold',
  },
  deleteSection: {
    marginTop: 40,
    marginBottom: 30,
    alignItems: 'center',
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ff4444',
  },
  deleteButtonText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#ff4444',
  },
  deleteNote: {
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
    color: '#999',
    marginTop: 8,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: 'Poppins-Bold',
    color: '#333',
    marginBottom: 20,
  },
  modalOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  modalOptionText: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#333',
  },
  modalOptionSelected: {
    color: '#800000',
    fontFamily: 'Poppins-SemiBold',
  },
};

export default PrivacySettingsScreen;