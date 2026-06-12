import React, { useEffect, useState } from "react";
import { View, StyleSheet, Text } from "react-native";
import ImageComponent from "../../components/commons/ImageComponent";
import ButtonComponent from "../../components/commons/ButtonComponent";

export default function Welcome({navigation}){

    const [step, setStep] = useState('step1')

    function handleNext(){
            navigation.navigate('auth')
        
    }

    function handleStep(){
        if(step === 'step1'){
            setStep('step2')
            return
        }
        navigation.navigate('auth')
    }

    return(
        <View style={styles.container}>
            <ButtonComponent
                onPress={handleNext}
                style={styles.next}
            >
                <Text style={styles.textN}>
                    {step === 'step1' ? 'Passer' : 'J\'ai déjà un compte'}
                </Text>
            </ButtonComponent>

            {step === 'step1' && (
                <>
                <View style={styles.imgContainer}>
                    <ImageComponent source={require('../../assets/images/doc.jpeg')} style={styles.img} />
                </View>

                <View style={styles.textCont}>
                    <Text style={styles.textCont1}>Service</Text>
                    <View style={styles.textContT}>
                        <Text style={styles.textCont2}>RD</Text>
                        <Text style={styles.textCont3}>V</Text>
                    </View>
                    
                </View>

                <Text style={styles.text}>Une application de Rendez-Vous.</Text>
                </>
            )}

            
            

            <View style={styles.step}>
                <View style={[styles.step1, step === 'step1' && styles.activet ]}></View>
                <View style={[styles.step2, step === 'step2' && styles.activet ]}></View>
            </View>

            <View style={styles.cc}>
                <ButtonComponent
                    onPress={handleStep}
                    style={styles.nextStep}
                >
                    <Text style={styles.textB}>
                        {step === 'step1' ? 'Suivant' : 'Créer un compte'}
                    </Text>
                </ButtonComponent>
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F6FA",
        justifyContent: "space-between",
        paddingVertical: 60,
        paddingHorizontal: 20
    },

    cc: {},

    imgContainer: {
        height: 320,
        justifyContent: "center",
        alignItems: "center"
    },

    img: {
        width: "100%",
        height: "100%",
        resizeMode: "contain"
    },

    textCont: {
        alignItems: "center",
        justifyContent: "center"
    },

    textContT: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6
    },

    textCont1: {
        fontSize: 30,
        fontWeight: "700",
        color: "#2C3E50",
        marginBottom: 5
    },

    textCont2: {
        fontSize: 34,
        fontWeight: "800",
        color: "#2C3E50"
    },

    textCont3: {
        fontSize: 34,
        fontWeight: "800",
        color: "#2E86DE"
    },

    next: {
        alignSelf: "flex-end",
        paddingHorizontal: 10
    },

    textN: {
        color: "#2E86DE",
        fontWeight: "600",
        fontSize: 16
    },

    text: {
        textAlign: "center",
        fontWeight: "500",
        color: "#7F8C8D",
        letterSpacing: 1
    },

    step: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10
    },

    step1: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: "#DADCE0"
    },

    step2: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: "#DADCE0"
    },

    activet: {
        backgroundColor: "#2E86DE"
    },

    nextStep: {
        backgroundColor: "#2E86DE",
        padding: 16,
        borderRadius: 12,
        marginHorizontal: 10,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3
    },

    textB: {
        color: "#fff",
        textAlign: "center",
        fontSize: 16,
        fontWeight: "600"
    },

    // STEP 2
    textStep: {
        fontSize: 26,
        fontWeight: "700",
        textAlign: "center",
        color: "#2C3E50"
    },

    textS: {
        color: "#2E86DE",
        textAlign: "center",
        fontSize: 14,
        fontWeight: "600",
        textTransform: "uppercase"
    },

    textCont1S: {
        textAlign: "center",
        fontSize: 16,
        fontWeight: "500",
        color: "#2C3E50",
        lineHeight: 24
    },

    textContS: {
        marginVertical: 10
    }
});