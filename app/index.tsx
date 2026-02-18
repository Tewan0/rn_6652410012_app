import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { UIActivityIndicator } from "react-native-indicators";

export default function Index() {
  setTimeout(() => {
    router.replace("/calculator");
  }, 3000);
  return (
    <View style={styles.mainContainer}>
      <View style={styles.container}>
        <Image
          source={require("@/assets/images/taxiCar.png")}
          style={styles.imgTaxiCar}
        />
        <Text style={styles.txt1}>Taxi Meter</Text>
        <Text style={styles.txt2}>THAI FARE CALCULATOR</Text>
        <UIActivityIndicator
          size={30}
          count={8}
          color="#039900"
          style={{ marginTop: 20 }}
        />
      </View>
      <View
        style={{
          alignItems: "center",
          position: "absolute",
          bottom: "10%",
        }}
      >
        <Text style={styles.nameTxt}>ID: 6652410012</Text>
        <Text style={styles.nameTxt}>NAME: เทวัญ ประทุมรัตน์</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  nameTxt: {
    fontSize: 14,
    fontFamily: "Prompt_400Regular",
    color: "#616161",
  },
  txt2: {
    fontSize: 12,
    fontFamily: "Prompt_700Bold",
    marginTop: 5,
    color: "#039900",
  },
  txt1: {
    fontSize: 40,
    fontFamily: "Prompt_700Bold",
    marginTop: 10,
  },
  imgTaxiCar: {
    width: 150,
    height: 150,
  },
  container: {
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    width: "93%",
    height: "40%",
  },
  mainContainer: {
    flex: 1,
    backgroundColor: "#FED700",
    alignItems: "center",
    justifyContent: "center",
  },
});
