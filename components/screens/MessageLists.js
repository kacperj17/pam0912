import React, { Component, useState } from "react";
import {
  Image,
  Pressable,
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import * as Font from "expo-font";


export class MessageList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      fontsLoaded: false,
      selectedId: 0,
    };
  }
  async loadFonts() {
    await Font.loadAsync({
      LatoBold: require("../../assets/fonts/Lato-Bold.ttf"),
      LatoRegular: require("../../assets/fonts/Lato-Regular.ttf"),
      LatoItalic: require("../../assets/fonts/Lato-Italic.ttf"),
    });
    this.setState({ fontsLoaded: true, selectedId: -1 });
  }

  componentDidMount() {
    this.loadFonts();
  }

  render() {
    if (this.state.fontLoaded === false) {
      return null;
    }
    return (
      <FlatList
        style={{ margin: 5 }}
        data={this.props.data}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              this.setState({
                selectedId: item.id,
                fontsLoaded: this.state.fontsLoaded,
              });
              this.props.onPressItem(item.id);
            }}
          >
            <View
              style={{
                padding: 5,
                marginTop: 5,
                backgroundColor: "pink",
                borderRadius: 10,
              }}
            >
              <Text
                style={{ fontSize: 18, fontFamily: "LatoItalic", padding: 5 }}
              >
                {item.subject}
              </Text>
              <Text
                style={{ fontSize: 14, fontFamily: "LatoBold", padding: 5 }}
              >
                {item.from}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
      />
    );
  }
}
