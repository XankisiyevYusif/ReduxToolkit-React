import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { increaseTotalCard, increseTotalCardByAmount } from "../store/reducers/dataReducer";

const HomeScreen = () => {
  const cartTotal = useSelector((state) => state.dataReducer.totalCard);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState<number>(50);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Home</Text>
      <Text style={styles.text}>Cart Total: {cartTotal}</Text>
      <TextInput
        keyboardType="numeric"
        onChangeText={(text) => {
          setAmount(parseInt(text));
        }}
        value={amount.toString()}
      />
      <Pressable
        onPress={() => {
          dispatch(increaseTotalCard());
        }}
      >
        <Text>+</Text>
      </Pressable>
      <Pressable
        onPress={() => {
          dispatch(increseTotalCardByAmount(amount || 0));
        }}
      >
        <Text>+</Text>
      </Pressable>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 26,
    fontWeight: "700",
  },
});
