import theme from "@/theme/theme"
import React from "react"
import { StyleSheet, View } from "react-native"

type Props={
    children:React.ReactNode
}

function DataInCenter({children}:Props){
    return (
        <View style={styles.container}>
            {children}
        </View>
    )
}
export default DataInCenter

const styles=StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:theme.backgroundColor.surface
    }
})