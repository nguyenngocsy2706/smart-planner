import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

const HomeScreen = () => {
  const navigation = useNavigation();

  // Danh sách công việc mẫu (sau này sẽ lấy từ backend)
  const [tasks, setTasks] = useState([
    { id: "1", title: "Học React Native", time: "08:00 - 10:00" },
    { id: "2", title: "Viết báo cáo đồ án", time: "13:00 - 15:00" },
    { id: "3", title: "Họp nhóm Smart Planner", time: "16:00 - 17:00" },
  ]);

  const renderItem = ({ item }) => (
    <View style={styles.taskItem}>
      <View>
        <Text style={styles.taskTitle}>{item.title}</Text>
        <Text style={styles.taskTime}>{item.time}</Text>
      </View>
      <Ionicons name="checkmark-circle-outline" size={28} color="#2e86de" />
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Tiêu đề */}
      <Text style={styles.header}>Danh sách công việc</Text>

      {/* Danh sách task */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        style={{ width: "100%" }}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* Nút thêm công việc */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate("AddTask")}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2e86de",
    marginBottom: 20,
    textAlign: "center",
  },
  taskItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f1f3f6",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
  taskTime: {
    fontSize: 14,
    color: "#888",
  },
  addButton: {
    position: "absolute",
    right: 20,
    bottom: 30,
    backgroundColor: "#2e86de",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
});
