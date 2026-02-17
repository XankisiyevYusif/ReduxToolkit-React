import { StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import { useSelector } from "react-redux";

const ProductScreen = () => {
  const cartTotal = useSelector((state) => state.dataReducer.totalCard);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Products</Text>
      <Text style={styles.text}>Cart Total: {cartTotal}</Text>
    </View>
  );
};

export default ProductScreen;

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
