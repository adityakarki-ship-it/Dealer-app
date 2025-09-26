import OnboardingPage from '@/components/ui/Page';
import theme from '@/theme/theme';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
function TourGuide(){
    const[steps, setSteps]=useState(1);


    return (
    <View style={styles.container}>
       {
            steps==1 &&  <OnboardingPage leftButton='Skip' text='Access to a Large Buyer Network' currentStep={steps} setSteps={setSteps}/>
       }
    {
        steps==2 && <OnboardingPage leftButton='Skip' text='Access to a Large Buyer Network' currentStep={steps} setSteps={setSteps}/>
    }
    {
         steps==3 && <OnboardingPage text='Access to a Large Buyer Network' currentStep={steps} setSteps={setSteps}/>
    }
    </View>
    )
}
export default TourGuide;

const styles=StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:theme.backgroundColor.surface,
    },
   
})
