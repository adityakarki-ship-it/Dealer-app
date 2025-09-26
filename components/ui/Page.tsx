import theme from '@/theme/theme';
import { Image } from 'expo-image';
import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
type Props={
    text:string,

    leftButton?: string,
   
    setSteps?: (step: number) => void,
    currentStep?: number
}
function OnboardingPage({text,setSteps,currentStep, leftButton}:Props){
    const animatedValue = useRef(new Animated.Value(0)).current;

    const imageMap = {
        1: require('@/assets/images/Maskgroup.png'),
        2: require('@/assets/images/image175.png'),
        3: require('@/assets/images/Rectangle.png'),
    };

    const currentImage = imageMap[currentStep as keyof typeof imageMap];
    useEffect(() => {
        const animate = () => {
            Animated.sequence([
                Animated.timing(animatedValue, {
                    toValue: 1,
                    duration: 500,
                    useNativeDriver: false,
                }),
                Animated.timing(animatedValue, {
                    toValue: 2,
                    duration: 500,
                    useNativeDriver: false,
                }),
                Animated.timing(animatedValue, {
                    toValue: 3,
                    duration: 500,
                    useNativeDriver: false,
                }),
                Animated.timing(animatedValue, {
                    toValue: 0,
                    duration: 500,
                    useNativeDriver: false,
                })
            ]).start(() => animate());
        };
        animate();
    }, []);

    function handlePress(){
        if (setSteps && currentStep && currentStep < 3) {
            setSteps(currentStep + 1);
           }
    }

    return (
    <View style={styles.container}>
        <View style={styles.imageContainer}>
            <Image
            source={currentImage}
            style={styles.imageStyles}
            />
            <Text style={styles.text}>
                {text}
            </Text>
        </View>
        <View style={styles.secondContainer}>
            
                {/* // TODO: keep track of the currentStep it should not go more than 3rd step */}
                <Pressable onPress={()=> setSteps && currentStep && setSteps(currentStep + 1)} style={styles.circularButton}>
                    <Text style={styles.buttonText}>{leftButton}</Text>
                </Pressable>
            
           
           <View style={styles.spinnerContainer}>
               <View style={[styles.borderSegment, styles.segment1]} />
               <View style={[styles.borderSegment, styles.segment2]} />
               <View style={[styles.borderSegment, styles.segment3]} />
               <Pressable style={styles.circularButton} onPress={handlePress}>
                   <Text style={styles.buttonText}>Next</Text>
               </Pressable>
           </View>
        </View>
    </View>
    )
}
export default OnboardingPage;

const styles=StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:theme.backgroundColor.surface,
    },
    imageContainer: {
        flex: 1,
        position: 'relative',
    },
    imageStyles:{
        width: '100%',
        height: '100%',
        objectFit:'cover',
        position: 'absolute',
        
    },
    text:{
        position: 'absolute',
        top: 60,
        left: 0,
        right: 0,
        textAlign: 'center',
        fontWeight: '600',
        fontSize: 28,
        color: '#000',
        zIndex: 10,
        paddingHorizontal: 20,
    },
    secondContainer:{
        flexDirection:'row',
        paddingHorizontal: 20,
        paddingVertical: 20,
        justifyContent:'space-between',
        alignItems: 'center',
    },
    circularButton: {
        backgroundColor: '#007AFF',
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontWeight: '600',
        fontSize: 12,
    },
    spinnerContainer: {
        width: 80,
        height: 80,
        borderRadius: 36,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    borderSegment: {
        position: 'absolute',
        width: 76,
        height: 76,
        borderRadius: 38,
        borderWidth: 4,
        borderColor: 'transparent',
        borderStyle: 'solid',
    },
    segment1: {
        borderTopColor: '#000',
        transform: [{ rotate: '-45deg' }], // randomly set according to how UI is displayed
    },
    segment2: {
        borderRightColor: '#ccc',
        transform: [{ rotate: '105deg' }], // randomly set according to how UI is displayed
    },
    segment3: {
        borderBottomColor: '#ccc',
        transform: [{ rotate: '250deg' }], // randomly set according to how UI is displayed
    },
})