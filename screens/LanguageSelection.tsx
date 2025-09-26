import CustomBottomSheet from '@/components/molecules/CustomBottomSheet';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function LanguageSelection() {
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  // language array
  const languages=['English','हिंदी',]

  const handleContinue = () => {
    // Navigate to main tabs after language selection
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      {/* Background Image */}
      <View style={styles.backgroundContainer}>
        <Image
          source={require('@/assets/images/image 105.png')}
          style={styles.backgroundImage}
          contentFit="cover"
        />
        {/* Overlay for better text visibility */}
        <View style={styles.overlay} />
      </View>

      {/* Content */}
     <CustomBottomSheet>
       <View style={styles.contentContainer}>
        {/* Language Selection Card */}
        <View style={styles.card}>
          <Text style={styles.title}>Select Your Language</Text>

          <View style={styles.languageOptions}>
       
            {
              languages.map((language)=>(
                 <TouchableOpacity
                 key={language}
              style={[
                styles.languageButton,
                selectedLanguage === language && styles.selectedButton
              ]}
              onPress={() => setSelectedLanguage(language)}
            >
              <Text style={[
                styles.languageText,
                selectedLanguage === language && styles.selectedText
              ]}>
                {language}
              </Text> 
             </TouchableOpacity>
              ))
                
            }
          
          

         
          </View>

          {/* Continue Button */}
          <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
            <Text style={styles.continueText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </View>
     </CustomBottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width:"100%",
    
  },
  backgroundContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.1)', // Light overlay
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    width:'100%'
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    // shadowColor: '#000',
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 30,
    textAlign: 'center',
  },
  languageOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 30,
    gap: 20,
  },
  languageButton: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    backgroundColor: '#F9F9F9',
    alignItems: 'center',
  },
  selectedButton: {
    borderColor: '#007AFF',
    backgroundColor: '#E3F2FD',
  },
  languageText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  selectedText: {
    color: '#007AFF',
    fontWeight: '600',
  },
  continueButton: {
    width: '100%',
    backgroundColor: '#666',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  continueText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});