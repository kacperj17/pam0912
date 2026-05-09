import { useState } from "react";
import { View, Button, Alert } from "react-native";
import { MessageList } from "./MessageLists";

import { messages } from "../../data/messages";

export const PostsScreen = ({ navigation }) => {
  const [messageList, setMessageList] = useState(messages);
  const [selectedId, setSelectedId] = useState(null);

  const createDeleteButtonAlert = (id) =>
    Alert.alert("Delete", "Are you sure? Delete this message?", [
      {
        text: "Cancel",
        onPress: () => {},
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          setMessageList((currentMessages) =>
            currentMessages.filter((message) => message.id !== id),
          );

          setSelectedId(null);

          navigation.setOptions({
            title: "Posts",
            headerRight: undefined,
          });
        },
      },
    ]);

  return (
    <View style={{ flex: 1 }}>
      <MessageList
        data={messageList}
        onPressItem={(id) => {
          setSelectedId(id);

          navigation.setOptions({
            title: "Selected post: " + id,
            headerRight: () => (
              <View style={{ flexDirection: "row", columnGap: 5 }}>
                <Button
                  onPress={() => createDeleteButtonAlert(id)}
                  title="Delete"
                  color="red"
                />
                <Button
                  onPress={() =>
                    navigation.navigate("Details", {
                      postId: id,
                    })
                  }
                  title="Details"
                  color="brown"
                />
              </View>
            ),
          });
        }}
      />
    </View>
  );
};
