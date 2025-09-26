import DataInCenter from "@/components/molecules/DataInCenter";
import theme from "@/theme/theme";
import { Image } from 'expo-image';
import { StyleSheet, Text, View } from "react-native";

type Props={
    children:React.ReactNode
}
function BotWelcome({children}:Props){
    return(
        <DataInCenter>
            <View style={styles.container}>
                <Text style={styles.text}>Welcome to Vyngo </Text>
                <Text style={styles.subText}>Accelerate your commercial vehicle business</Text>
            </View>
             <Image
        source={require('@/assets/images/image67.png')}
        style={styles.imageStyle}
      />
        </DataInCenter>
    )
}
export default BotWelcome

const styles=StyleSheet.create({
    container:{
        width:'100%',
        justifyContent:'center',
        alignItems:'center'

    },
    text:{
        color:theme.textColor.heading,
        fontWeight:'600',
        fontSize:24
    },
    subText:{
        color:theme.textColor.subtext,
        fontWeight:'400',
        fontSize:16
    },
    imageStyle:{
        width:'100%',
        height:'50%',
        position:'absolute',
        bottom:0,
        left:0,
        right:0,
        objectFit:'contain'
    }

})