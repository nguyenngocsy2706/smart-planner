import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

const AddTaskScreen = () => {
  const navigation = useNavigation();

  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");
  const [description, setDescription] = useState("");

  const handleSave = () => {
    if (!title || !time) {
      Alert.alert("Lỗi", "Vui lòng nhập tiêu đề và thời gian");
      return;
    }

    // Sau này sẽ lưu vào backend hoặc state toàn cục
    console.log("Công việc mới:", { title, time, description });
    Alert.alert("Thành công", "Đã thêm công việc mới!");

    // Quay lại màn hình Home
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Thêm công việc mới</Text>

      <TextInput
        style={styles.input}
        placeholder="Tiêu đề công việc"
        placeholderTextColor="#aaa"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Thời gian (VD: 08:00 - 10:00)"
        placeholderTextColor="#aaa"
        value={time}
        onChangeText={setTime}
      />

      <TextInput
        style={[styles.input, { height: 100, textAlignVertical: "top" }]}
        placeholder="Mô tả chi tiết"
        placeholderTextColor="#aaa"
        multiline
        numberOfLines={4}
        value={description}
        onChangeText={setDescription}
      />

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Lưu công việc</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.suggestButton}
        onPress={() => navigation.navigate("ScheduleSuggestion")}
      >
        <Text style={styles.suggestText}>Xem gợi ý lịch trình</Text>
      </TouchableOpacity>
    </View>
  );
};

export default AddTaskScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    paddingTop: 60,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2e86de",
    marginBottom: 30,
    textAlign: "center",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 16,
  },
  button: {
    backgroundColor: "#2e86de",
    borderRadius: 10,
    paddingVertical: 14,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  suggestButton: {
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  suggestText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

});
